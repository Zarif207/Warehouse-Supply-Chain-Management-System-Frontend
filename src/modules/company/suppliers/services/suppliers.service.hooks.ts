"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type {
  TSupplierFilters,
  TSupplierFormValues,
  TSupplierPaymentValues,
} from "../suppliers.types";
import {
  createSupplier,
  getSupplier,
  getSupplierPayables,
  getSuppliers,
  inviteSupplier,
  paySupplier,
  updateSupplier,
} from "./suppliers.service";

function useSupplierKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useSuppliers(filters: TSupplierFilters) {
  const keys = useSupplierKeys();
  return useInfiniteQuery({
    queryKey: keys.list("suppliers", { ...filters }),
    queryFn: ({ pageParam, signal }) => getSuppliers({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useSupplier(supplierId: string) {
  const keys = useSupplierKeys();
  return useQuery({
    queryKey: keys.detail("suppliers", supplierId),
    queryFn: ({ signal }) => getSupplier(supplierId, signal),
  });
}

export function useSupplierPayables(supplierId: string) {
  const keys = useSupplierKeys();
  return useQuery({
    queryKey: keys.custom("suppliers", supplierId, "payables"),
    queryFn: ({ signal }) => getSupplierPayables(supplierId, signal),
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

export function useUpdateSupplier(supplierId: string) {
  const refresh = useRefreshSuppliers();
  return useMutation({
    mutationFn: (values: TSupplierFormValues) => updateSupplier(supplierId, values),
    onSuccess: refresh,
  });
}

export function useInviteSupplier(supplierId: string) {
  const refresh = useRefreshSuppliers();
  return useMutation({ mutationFn: () => inviteSupplier(supplierId), onSuccess: refresh });
}

export function usePaySupplier(supplierId: string) {
  const refresh = useRefreshSuppliers();
  return useMutation({
    mutationFn: (input: { values: TSupplierPaymentValues; idempotencyKey: string }) =>
      paySupplier(supplierId, input.values, input.idempotencyKey),
    onSuccess: refresh,
  });
}
