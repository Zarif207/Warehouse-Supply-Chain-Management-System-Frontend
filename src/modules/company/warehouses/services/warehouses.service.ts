import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMock } from "@/lib/mockAdapter";
import {
  warehouseMapSchema,
  shelfDetailSchema,
  warehouseSchema,
  type TShelfDetail,
  type TWarehouse,
  type TWarehouseFormValues,
  type TWarehouseMap,
} from "../warehouses.types";

// A company has at most a handful of warehouses (plan limit), so the list is one page.
const WAREHOUSES_LIMIT = 100;

const createdSchema = z.object({ id: z.string() });
type TCreated = z.infer<typeof createdSchema>;

export async function getWarehouses(signal?: AbortSignal): Promise<TWarehouse[]> {
  return (
    await apiClient<TWarehouse[]>("/warehouses", {
      query: { limit: WAREHOUSES_LIMIT },
      signal,
      schema: z.array(warehouseSchema),
    })
  ).data;
}

export async function getWarehouse(warehouseId: string, signal?: AbortSignal) {
  return (
    await apiClient<TWarehouse>(`/warehouses/${warehouseId}`, { signal, schema: warehouseSchema })
  ).data;
}

export async function getWarehouseMap(
  warehouseId: string,
  signal?: AbortSignal,
): Promise<TWarehouseMap> {
  return (
    await apiClient<TWarehouseMap>(`/warehouses/${warehouseId}/map`, {
      signal,
      schema: warehouseMapSchema,
    })
  ).data;
}

export async function createWarehouse(values: TWarehouseFormValues): Promise<TWarehouse> {
  return (await apiClient("/warehouses", { method: "POST", body: values, schema: warehouseSchema }))
    .data;
}

export async function createZone(warehouseId: string, name: string): Promise<TCreated> {
  return (
    await apiClient(`/warehouses/${warehouseId}/zones`, {
      method: "POST",
      body: { name },
      schema: createdSchema,
    })
  ).data;
}

export async function createRack(
  zoneId: string,
  rack: { code: string; gridX: number; gridY: number },
): Promise<TCreated> {
  return (
    await apiClient(`/zones/${zoneId}/racks`, { method: "POST", body: rack, schema: createdSchema })
  ).data;
}

// The server makes the shelf codes.
export async function createShelves(rackId: string, count: number): Promise<void> {
  await apiClient(`/racks/${rackId}/shelves`, { method: "POST", body: { count } });
}

export async function getShelf(shelfId: string, signal?: AbortSignal): Promise<TShelfDetail> {
  if (env.apiMocks) {
    // The mock has one full shelf. Any other shelf shows its map row with nothing inside.
    const shelf = (await loadMock<TShelfDetail>("shelves.detail")).data;
    if (shelf.id === shelfId) return shelf;
    for (const name of ["warehouses.map", "warehouses.map-chattogram"]) {
      const map = (await loadMock<TWarehouseMap>(name)).data;
      const row = [
        ...map.specialLocations,
        ...map.zones.flatMap((zone) => zone.racks.flatMap((rack) => rack.shelves)),
      ].find((item) => item.id === shelfId);
      if (row) return { ...row, warehouse: map.warehouse, contents: [] };
    }
    throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Shelf not found." });
  }
  return (
    await apiClient<TShelfDetail>(`/shelves/${shelfId}`, { signal, schema: shelfDetailSchema })
  ).data;
}

// What the floor editor has to send, and what of it has reached the server.
export type TFloorWork = {
  zones: { ref: string; name: string }[];
  racks: {
    ref: string;
    zoneRef: string;
    id?: string;
    code: string;
    gridX: number;
    gridY: number;
    shelves: number;
  }[];
  extra: [rackId: string, count: number][];
};

export type TFloorDone = {
  zoneIds: Record<string, string>;
  rackIds: Record<string, string>;
  // Racks and extra shelves that are completely saved.
  racks: string[];
  extra: string[];
  failedRack?: string;
};

// One call after another, parent first. `done` fills as it goes, so a second try sends the rest.
export async function saveFloor(warehouseId: string, work: TFloorWork, done: TFloorDone) {
  for (const zone of work.zones) {
    done.zoneIds[zone.ref] = (await createZone(warehouseId, zone.name)).id;
  }
  for (const rack of work.racks) {
    done.failedRack = rack.ref;
    const { code, gridX, gridY } = rack;
    const zoneId = done.zoneIds[rack.zoneRef] ?? rack.zoneRef;
    const rackId = rack.id ?? (await createRack(zoneId, { code, gridX, gridY })).id;
    done.rackIds[rack.ref] = rackId;
    await createShelves(rackId, rack.shelves);
    done.racks.push(rack.ref);
  }
  done.failedRack = undefined;
  for (const [rackId, count] of work.extra) {
    await createShelves(rackId, count);
    done.extra.push(rackId);
  }
}
