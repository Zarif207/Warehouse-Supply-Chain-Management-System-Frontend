"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type {
  TPhoneResponse,
  TPurchaseOrderFilters,
  TPurchaseOrderFormValues,
} from "../purchase-orders.types";
import {
  createPurchaseOrder,
  getPurchaseOrder,
  getPurchaseOrders,
  getReorderSuggestions,
  recordPhoneResponse,
  runOrderCommand,
} from "./purchase-orders.service";

function usePurchaseOrderKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function usePurchaseOrders(filters: TPurchaseOrderFilters) {
  const keys = usePurchaseOrderKeys();
  return useInfiniteQuery({
    queryKey: keys.list("purchase-orders", { ...filters }),
    queryFn: ({ pageParam, signal }) => getPurchaseOrders({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function usePurchaseOrder(id: string) {
  const keys = usePurchaseOrderKeys();
  return useQuery({
    queryKey: keys.detail("purchase-orders", id),
    queryFn: ({ signal }) => getPurchaseOrder(id, signal),
  });
}

export function useReorderSuggestions() {
  const keys = usePurchaseOrderKeys();
  return useInfiniteQuery({
    queryKey: keys.list("reorder-suggestions", {}),
    queryFn: ({ pageParam, signal }) => getReorderSuggestions(pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

// Every change to an order can move stock, payables and the receiving list, so all of them reload.
function useRefreshAfterChange() {
  const queryClient = useQueryClient();
  const keys = usePurchaseOrderKeys();
  return () => queryClient.invalidateQueries({ queryKey: keys.root });
}

export function useCreatePurchaseOrder() {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (values: TPurchaseOrderFormValues) => createPurchaseOrder(values),
    onSuccess: refresh,
  });
}

export function useOrderCommand(id: string) {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (input: {
      command: "submit" | "approve" | "send-back" | "cancel" | "close";
      reason?: string;
    }) => runOrderCommand(id, input.command, input.reason),
    // A 409 means another user moved the order first; reload so the page shows the new status.
    onSettled: refresh,
  });
}

export function usePhoneResponse(id: string) {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (response: TPhoneResponse) => recordPhoneResponse(id, response),
    onSettled: refresh,
  });
}
