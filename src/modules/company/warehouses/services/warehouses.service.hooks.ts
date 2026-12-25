"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TWarehouseFormValues } from "../warehouses.types";
import {
  createWarehouse,
  getShelf,
  getWarehouse,
  getWarehouseMap,
  getWarehouses,
  saveFloor,
  type TFloorDone,
  type TFloorWork,
} from "./warehouses.service";

function useWarehouseKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useWarehouses(enabled = true) {
  const keys = useWarehouseKeys();
  return useQuery({
    queryKey: keys.list("warehouses"),
    queryFn: ({ signal }) => getWarehouses(signal),
    enabled,
  });
}

export function useWarehouse(warehouseId: string, enabled = true) {
  const keys = useWarehouseKeys();
  return useQuery({
    queryKey: keys.detail("warehouses", warehouseId),
    queryFn: ({ signal }) => getWarehouse(warehouseId, signal),
    enabled,
  });
}

export function useWarehouseMap(warehouseId: string, enabled = true) {
  const keys = useWarehouseKeys();
  return useQuery({
    queryKey: keys.custom("warehouses", warehouseId, "map"),
    queryFn: ({ signal }) => getWarehouseMap(warehouseId, signal),
    enabled,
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
    meta: { showsErrorInPlace: true },
    mutationFn: (values: TWarehouseFormValues) => createWarehouse(values),
    onSuccess: refresh,
  });
}

// The map and the counts are read once, after the whole floor is sent.
export function useSaveFloor(warehouseId: string) {
  const refresh = useRefreshWarehouses();
  return useMutation({
    meta: { showsErrorInPlace: true },
    mutationFn: (input: { work: TFloorWork; done: TFloorDone }) =>
      saveFloor(warehouseId, input.work, input.done),
    onSettled: refresh,
  });
}
