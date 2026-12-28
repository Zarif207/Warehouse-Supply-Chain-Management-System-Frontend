"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TInventoryFilters, TMovementFilters } from "../inventory.types";
import {
  getInventory,
  getInventoryProduct,
  getStockMovements,
  setBatchBlocked,
} from "./inventory.service";

function useInventoryKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useInventory(filters: TInventoryFilters) {
  const keys = useInventoryKeys();
  return useInfiniteQuery({
    queryKey: keys.list("inventory", { ...filters }),
    queryFn: ({ pageParam, signal }) => getInventory({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useInventoryProduct(productId: string) {
  const keys = useInventoryKeys();
  return useQuery({
    queryKey: keys.custom("inventory", "product", productId),
    queryFn: ({ signal }) => getInventoryProduct(productId, signal),
    // The map asks only after a product is picked.
    enabled: Boolean(productId),
  });
}

// The ledger uses cursor paging: each page carries the cursor of the next one.
export function useStockMovements(filters: TMovementFilters) {
  const keys = useInventoryKeys();
  return useInfiniteQuery({
    queryKey: keys.list("stock-movements", { ...filters }),
    queryFn: ({ pageParam, signal }) =>
      getStockMovements({ ...filters, cursor: pageParam }, signal),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => (last.meta?.hasMore ? last.meta.nextCursor : undefined),
  });
}

export function useSetBatchBlocked() {
  const queryClient = useQueryClient();
  const keys = useInventoryKeys();
  return useMutation({
    mutationFn: (input: { batchId: string; blocked: boolean; reason: string }) =>
      setBatchBlocked(input.batchId, input.blocked, input.reason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [...keys.root, "inventory"] }),
  });
}
