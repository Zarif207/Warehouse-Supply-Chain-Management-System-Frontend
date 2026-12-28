import { z, type ZodType } from "zod";
import { apiClient } from "@/lib/apiClient";
import { todayInDhaka } from "@/lib/formatDate";
import {
  getWarehouseMap,
  getWarehouses,
} from "@/modules/company/warehouses/services/warehouses.service";
import type { TOffsetMeta } from "@/types/api/envelope";
import {
  openingPartySchema,
  openingProductSchema,
  openingResultSchema,
  type TOpeningData,
  type TOpeningProduct,
  type TOpeningRequest,
  type TOpeningResult,
  type TOpeningWarehouse,
} from "../opening-balances.types";

const PAGE_LIMIT = 100;

type TWarehouseRef = { id: string; name: string };

// Every row of a name-sorted list, 100 at a time.
async function getAllRows<TRow>(
  path: string,
  schema: ZodType<TRow>,
  signal?: AbortSignal,
): Promise<TRow[]> {
  const rows: TRow[] = [];
  for (let page = 1; ; page += 1) {
    const { data, meta } = await apiClient<TRow[], TOffsetMeta>(path, {
      query: { page, limit: PAGE_LIMIT, sortBy: "name", sortOrder: "asc" },
      signal,
      schema: z.array(schema),
    });
    rows.push(...data);
    if (!meta || page >= meta.totalPages) return rows;
  }
}

async function getProducts(signal?: AbortSignal): Promise<TOpeningProduct[]> {
  const products = await getAllRows("/products", openingProductSchema, signal);
  return products.map((product) => ({
    id: product.id,
    name: product.name,
    piecesPerCarton: product.cartonSize,
    buyingPrice: product.buyingPrice ?? "",
    tracksBatches: product.tracksBatch,
  }));
}

// Goods go on normal shelves only. The owner reads every active warehouse; a manager gets the ones
// they work in, from the session.
async function getOpeningWarehouses(
  assigned: TWarehouseRef[] | null,
  signal?: AbortSignal,
): Promise<TOpeningWarehouse[]> {
  const refs = assigned ?? (await getWarehouses(signal)).filter((warehouse) => warehouse.isActive);
  return Promise.all(
    refs.map(async ({ id, name }) => {
      const map = await getWarehouseMap(id, signal);
      const shelves = map.zones
        .flatMap((zone) => zone.racks.flatMap((rack) => rack.shelves))
        .filter((shelf) => shelf.type === "SHELF" && shelf.isActive)
        .map((shelf) => ({ id: shelf.id, code: shelf.code }));
      return { id, name, shelves };
    }),
  );
}

// Everything the forms choose from. `assigned` is null for the owner.
export async function getOpeningData(
  assigned: TWarehouseRef[] | null,
  signal?: AbortSignal,
): Promise<TOpeningData> {
  const [products, warehouses, shops, suppliers] = await Promise.all([
    getProducts(signal),
    getOpeningWarehouses(assigned, signal),
    getAllRows("/shops", openingPartySchema, signal),
    getAllRows("/suppliers", openingPartySchema, signal),
  ]);
  return { today: todayInDhaka(), products, warehouses, shops, suppliers };
}

// One request for everything: the server saves all of it or none of it.
export async function saveOpening(body: TOpeningRequest): Promise<TOpeningResult> {
  return (
    await apiClient<TOpeningResult>("/opening-balances", {
      method: "POST",
      body,
      schema: openingResultSchema,
    })
  ).data;
}
