"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TWarehouseFormValues } from "../warehouses.types";
import {
  createRack,
  createShelves,
  createWarehouse,
  createZone,
  deleteRack,
  deleteShelf,
  getShelf,
  getWarehouse,
  getWarehouseMap,
  getWarehouses,
} from "./warehouses.service";

function useWarehouseKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useWarehouses() {
  const keys = useWarehouseKeys();
  return useQuery({
    queryKey: keys.list("warehouses"),
    queryFn: ({ signal }) => getWarehouses(signal),
  });
}

export function useWarehouse(warehouseId: string) {
  const keys = useWarehouseKeys();
  return useQuery({
    queryKey: keys.detail("warehouses", warehouseId),
    queryFn: ({ signal }) => getWarehouse(warehouseId, signal),
  });
}

export function useWarehouseMap(warehouseId: string) {
  const keys = useWarehouseKeys();
  return useQuery({
    queryKey: keys.custom("warehouses", warehouseId, "map"),
    queryFn: ({ signal }) => getWarehouseMap(warehouseId, signal),
  });
}

export function useShelf(shelfId: string | null) {
  const keys = useWarehouseKeys();
  return useQuery({
    queryKey: keys.custom("shelves", shelfId ?? "none"),
    queryFn: ({ signal }) => getShelf(shelfId ?? "", signal),
    enabled: shelfId !== null,
  });
}

// Every structure change refreshes the warehouse list too, because it shows the shelf counts.
function useRefreshWarehouses() {
  const queryClient = useQueryClient();
  const keys = useWarehouseKeys();
  return () => queryClient.invalidateQueries({ queryKey: [...keys.root, "warehouses"] });
}

export function useCreateWarehouse() {
  const refresh = useRefreshWarehouses();
  return useMutation({
    mutationFn: (values: TWarehouseFormValues) => createWarehouse(values),
    onSuccess: refresh,
  });
}

export function useCreateZone(warehouseId: string) {
  const refresh = useRefreshWarehouses();
  return useMutation({
    mutationFn: (name: string) => createZone(warehouseId, name),
    onSuccess: refresh,
  });
}

export function useCreateRack() {
  const refresh = useRefreshWarehouses();
  return useMutation({
    mutationFn: (input: { zoneId: string; code: string; gridX: number; gridY: number }) =>
      createRack(input.zoneId, { code: input.code, gridX: input.gridX, gridY: input.gridY }),
    onSuccess: refresh,
  });
}

export function useCreateShelves() {
  const refresh = useRefreshWarehouses();
  return useMutation({
    mutationFn: (input: { rackId: string; count: number }) =>
      createShelves(input.rackId, input.count),
    onSuccess: refresh,
  });
}

export function useDeleteRack() {
  const refresh = useRefreshWarehouses();
  return useMutation({ mutationFn: (rackId: string) => deleteRack(rackId), onSuccess: refresh });
}

export function useDeleteShelf() {
  const refresh = useRefreshWarehouses();
  return useMutation({ mutationFn: (shelfId: string) => deleteShelf(shelfId), onSuccess: refresh });
}
