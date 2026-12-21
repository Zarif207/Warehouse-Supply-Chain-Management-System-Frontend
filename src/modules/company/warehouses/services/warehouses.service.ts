import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMock, loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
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

export async function getWarehouses(signal?: AbortSignal): Promise<TWarehouse[]> {
  if (env.apiMocks) {
    return (await loadMockRecords<TWarehouse>("warehouses", { limit: WAREHOUSES_LIMIT })).data;
  }
  return (
    await apiClient<TWarehouse[]>("/warehouses", {
      query: { limit: WAREHOUSES_LIMIT },
      signal,
      schema: z.array(warehouseSchema),
    })
  ).data;
}

export async function getWarehouse(warehouseId: string, signal?: AbortSignal) {
  if (env.apiMocks) {
    const all = await getWarehouses();
    const found = all.find((warehouse) => warehouse.id === warehouseId);
    if (!found)
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Warehouse not found." });
    return found;
  }
  return (
    await apiClient<TWarehouse>(`/warehouses/${warehouseId}`, { signal, schema: warehouseSchema })
  ).data;
}

export async function getWarehouseMap(
  warehouseId: string,
  signal?: AbortSignal,
): Promise<TWarehouseMap> {
  if (env.apiMocks) {
    // The mock has maps for two warehouses; any other warehouse starts with no zones.
    for (const name of ["warehouses.map", "warehouses.map-chattogram"]) {
      const map = (await loadMock<TWarehouseMap>(name)).data;
      if (map.warehouse.id === warehouseId) return map;
    }
    const warehouse = await getWarehouse(warehouseId);
    return {
      warehouse: { id: warehouse.id, name: warehouse.name, code: warehouse.code },
      zones: [],
      specialLocations: [],
    };
  }
  return (
    await apiClient<TWarehouseMap>(`/warehouses/${warehouseId}/map`, {
      signal,
      schema: warehouseMapSchema,
    })
  ).data;
}

// Mock only: a command without an example file just succeeds. Nothing is stored.
async function mockDone(name?: string) {
  if (name) await loadMockCommand(name);
}

export async function createWarehouse(values: TWarehouseFormValues): Promise<void> {
  if (env.apiMocks) return mockDone("warehouses.create");
  await apiClient("/warehouses", { method: "POST", body: values });
}

export async function createZone(warehouseId: string, name: string): Promise<void> {
  if (env.apiMocks) return mockDone("zones.create");
  await apiClient(`/warehouses/${warehouseId}/zones`, { method: "POST", body: { name } });
}

export async function createRack(
  zoneId: string,
  rack: { code: string; gridX: number; gridY: number },
): Promise<void> {
  if (env.apiMocks) return mockDone("racks.create");
  await apiClient(`/zones/${zoneId}/racks`, { method: "POST", body: rack });
}

// ASSUMED body `{ count }`: the contract plan names `POST /racks/{id}/shelves` but has no example.
export async function createShelves(rackId: string, count: number): Promise<void> {
  if (env.apiMocks) return mockDone();
  await apiClient(`/racks/${rackId}/shelves`, { method: "POST", body: { count } });
}

export async function deleteRack(rackId: string): Promise<void> {
  if (env.apiMocks) return mockDone("racks.delete");
  await apiClient(`/racks/${rackId}`, { method: "DELETE" });
}

// ASSUMED path `DELETE /shelves/{id}`: only `GET /shelves/{id}` is in the contract plan.
export async function deleteShelf(shelfId: string): Promise<void> {
  if (env.apiMocks) return mockDone();
  await apiClient(`/shelves/${shelfId}`, { method: "DELETE" });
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
