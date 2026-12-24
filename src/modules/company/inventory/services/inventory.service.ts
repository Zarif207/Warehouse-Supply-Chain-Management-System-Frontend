import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMock, loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TCursorMeta, TOffsetMeta } from "@/types/api/envelope";
import {
  inventoryProductSchema,
  inventoryRowSchema,
  movementSchema,
  type TInventoryFilters,
  type TInventoryProduct,
  type TInventoryRow,
  type TMovement,
  type TMovementFilters,
} from "../inventory.types";

const INVENTORY_PAGE_SIZE = 20;
const MOVEMENTS_PAGE_SIZE = 20;

export type TInventoryListParams = TInventoryFilters & { page: number };

// Mock only: the real server filters, so this mirrors the filters of the page.
function matchesInventory(row: TInventoryRow, filters: TInventoryFilters) {
  if (filters.warehouseId !== "all" && row.warehouse.id !== filters.warehouseId) return false;
  if (filters.attention && !(row.isLow || row.isExpiringSoon || row.onHand === 0)) return false;
  const needle = filters.query.trim().toLowerCase();
  if (!needle) return true;
  return `${row.product.name} ${row.product.sku}`.toLowerCase().includes(needle);
}

export async function getInventory(
  params: TInventoryListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TInventoryRow[], TOffsetMeta>> {
  const { page, query, warehouseId, attention } = params;
  if (env.apiMocks) {
    return loadMockRecords<TInventoryRow>("inventory", {
      page,
      limit: INVENTORY_PAGE_SIZE,
      filter: (row) => matchesInventory(row, { query, warehouseId, attention }),
    });
  }
  return apiClient<TInventoryRow[], TOffsetMeta>("/inventory", {
    query: {
      page,
      limit: INVENTORY_PAGE_SIZE,
      search: query.trim() || undefined,
      warehouseId: warehouseId === "all" ? undefined : warehouseId,
      attention: attention || undefined,
    },
    signal,
    schema: z.array(inventoryRowSchema),
  });
}

export async function getInventoryProduct(
  productId: string,
  signal?: AbortSignal,
): Promise<TInventoryProduct> {
  if (env.apiMocks) {
    // The mock has one product with shelf detail; other products have no shelves yet.
    const data = (await loadMock<TInventoryProduct>("inventory.product")).data;
    if (data.product.id === productId) return data;
    const { data: rows } = await loadMockRecords<TInventoryRow>("inventory", { limit: 1000 });
    const own = rows.filter((row) => row.product.id === productId);
    if (own.length === 0) {
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Product not found." });
    }
    return {
      product: own[0].product,
      warehouses: own.map((row) => ({
        warehouse: row.warehouse,
        onHand: row.onHand,
        reserved: row.reserved,
        available: row.available,
        quarantined: row.quarantined,
        locations: [],
      })),
    };
  }
  return (
    await apiClient<TInventoryProduct>(`/inventory/products/${productId}`, {
      signal,
      schema: inventoryProductSchema,
    })
  ).data;
}

export type TMovementListParams = TMovementFilters & { cursor: string | null };

// Mock only: the cursor is the index of the first row of the next page.
function matchesMovement(movement: TMovement, filters: TMovementFilters) {
  if (filters.warehouseId !== "all" && movement.warehouse.id !== filters.warehouseId) return false;
  if (filters.type !== "all" && movement.movementType !== filters.type) return false;
  if (filters.productId && movement.product.id !== filters.productId) return false;
  const needle = filters.query.trim().toLowerCase();
  if (!needle) return true;
  const text = `${movement.product.name} ${movement.batch?.batchNumber ?? ""} ${movement.shelf.code} ${movement.referenceNumber ?? ""}`;
  return text.toLowerCase().includes(needle);
}

export async function getStockMovements(
  params: TMovementListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TMovement[], TCursorMeta>> {
  const { cursor, query, warehouseId, type, productId } = params;
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TMovement>("stock-movements", { limit: 10_000 });
    const sorted = [...data].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const rows = sorted.filter((movement) =>
      matchesMovement(movement, { query, warehouseId, type, productId }),
    );
    const start = cursor ? Number(cursor) : 0;
    const end = start + MOVEMENTS_PAGE_SIZE;
    return {
      data: rows.slice(start, end),
      meta: {
        limit: MOVEMENTS_PAGE_SIZE,
        nextCursor: end < rows.length ? String(end) : null,
        hasMore: end < rows.length,
      },
      requestId: "mock",
    };
  }
  return apiClient<TMovement[], TCursorMeta>("/stock-movements", {
    query: {
      cursor: cursor ?? undefined,
      limit: MOVEMENTS_PAGE_SIZE,
      search: query.trim() || undefined,
      warehouseId: warehouseId === "all" ? undefined : warehouseId,
      movementType: type === "all" ? undefined : type,
      productId,
    },
    signal,
    schema: z.array(movementSchema),
  });
}

// A reason is required when a batch is blocked or unblocked, and the server writes it to the audit.
export async function setBatchBlocked(
  batchId: string,
  blocked: boolean,
  reason: string,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(blocked ? "batches.block" : "batches.unblock");
    return;
  }
  await apiClient(`/batches/${batchId}/${blocked ? "block" : "unblock"}`, {
    method: "POST",
    body: { reason },
  });
}
