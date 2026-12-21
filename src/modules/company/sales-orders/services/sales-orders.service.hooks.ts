"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TSalesOrderFilters, TSalesOrderFormValues } from "../sales-orders.types";
import {
  assignDelivery,
  createSalesOrder,
  getStaffMembers,
  getProductLookup,
  getSalesOrder,
  getSalesOrders,
  runSalesOrderCommand,
  type TOrderCommandInput,
} from "./sales-orders.service";

function useSalesOrderKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useSalesOrders(filters: TSalesOrderFilters) {
  const keys = useSalesOrderKeys();
  return useInfiniteQuery({
    queryKey: keys.list("sales-orders", { ...filters }),
    queryFn: ({ pageParam, signal }) => getSalesOrders({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useSalesOrder(id: string) {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.detail("sales-orders", id),
    queryFn: ({ signal }) => getSalesOrder(id, signal),
  });
}

export function useProductLookup() {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.custom("products", "lookup"),
    queryFn: ({ signal }) => getProductLookup(signal),
  });
}

// An order change moves stock, deliveries, invoices and shop dues, so the whole company reloads.
function useRefreshAfterChange() {
  const queryClient = useQueryClient();
  const keys = useSalesOrderKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useCreateSalesOrder() {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (values: TSalesOrderFormValues) => createSalesOrder(values),
    onSuccess: refresh,
  });
}

export function useSalesOrderCommand(id: string) {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (input: TOrderCommandInput) => runSalesOrderCommand(id, input),
    // A 409 means someone else moved the order first; the reload shows the new status.
    onSettled: refresh,
  });
}

export function useAssignDelivery(id: string) {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (memberId: string) => assignDelivery(id, memberId),
    onSettled: refresh,
  });
}

export function useStaffMembers() {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.custom("members", "staff"),
    queryFn: ({ signal }) => getStaffMembers(signal),
  });
}
