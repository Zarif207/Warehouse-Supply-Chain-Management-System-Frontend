"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TSupplierFilters, TSupplierFormValues } from "../suppliers.types";
import {
  createSupplier,
  getSupplier,
  getSupplierChoices,
  getSupplierOrder,
  getSupplierOrders,
  getSuppliers,
  inviteSupplier,
} from "./suppliers.service";

function useSupplierKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useSuppliers(filters: TSupplierFilters, enabled = true) {
  const keys = useSupplierKeys();
  return useInfiniteQuery({
    queryKey: keys.list("suppliers", { ...filters }),
    queryFn: ({ pageParam, signal }) => getSuppliers({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
    placeholderData: keepPreviousData,
    enabled,
  });
}

export function useSupplier(supplierId: string, enabled = true) {
  const keys = useSupplierKeys();
  return useQuery({
    queryKey: keys.detail("suppliers", supplierId),
    queryFn: ({ signal }) => getSupplier(supplierId, signal),
    enabled,
  });
}

export function useSupplierChoices() {
  const keys = useSupplierKeys();
  return useQuery({
    queryKey: keys.custom("suppliers", "choices"),
    queryFn: ({ signal }) => getSupplierChoices(signal),
  });
}

export function useSupplierOrders(supplierId: string, enabled = true) {
  const keys = useSupplierKeys();
  return useQuery({
    queryKey: keys.custom("purchase-orders", "of-supplier", supplierId),
    queryFn: ({ signal }) => getSupplierOrders(supplierId, signal),
    enabled,
  });
}

// The orders drawn on the time line, asked for together.
export function useSupplierOrderDetails(orderIds: string[]) {
  const keys = useSupplierKeys();
  return useQueries({
    queries: orderIds.map((orderId) => ({
      queryKey: keys.detail("purchase-orders", orderId),
      queryFn: ({ signal }: { signal: AbortSignal }) => getSupplierOrder(orderId, signal),
    })),
  });
}

function useRefreshSuppliers() {
  const queryClient = useQueryClient();
  const keys = useSupplierKeys();
  return () => queryClient.invalidateQueries({ queryKey: [...keys.root, "suppliers"] });
}

export function useCreateSupplier() {
  const refresh = useRefreshSuppliers();
  return useMutation({
    mutationFn: (values: TSupplierFormValues) => createSupplier(values),
    onSuccess: refresh,
  });
}

export function useInviteSupplier(supplierId: string) {
  const refresh = useRefreshSuppliers();
  return useMutation({ mutationFn: () => inviteSupplier(supplierId), onSuccess: refresh });
}
