"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  purchaseOrderStatuses,
  type TOrderQuery,
  type TPhoneResponse,
  type TPurchaseOrderFormValues,
  type TPurchaseOrderRow,
  type TPurchaseOrderStatus,
} from "../purchase-orders.types";
import {
  createPurchaseOrder,
  getOrders,
  getProductLookup,
  getBuyingPrices,
  getPurchaseOrder,
  getReorderSuggestions,
  recordPhoneResponse,
  runOrderCommand,
  updatePurchaseOrder,
  type TOrderCommand,
} from "./purchase-orders.service";

function usePurchaseOrderKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

type TOrderPage = TApiResult<TPurchaseOrderRow[], TOffsetMeta>;
type TStatusResult = {
  rows: TPurchaseOrderRow[];
  total: number;
  query: UseQueryResult<TOrderPage>;
};

// One question per status, asked together: the board and the tabs group them, and each answer
// brings its own count. `GET /purchase-orders` takes one status at a time.
export function useOrdersByStatus(
  filters: Omit<TOrderQuery, "status">,
  enabled = true,
): Record<TPurchaseOrderStatus, TStatusResult> {
  const keys = usePurchaseOrderKeys();
  const results = useQueries({
    queries: purchaseOrderStatuses.map((status) => ({
      queryKey: keys.list("purchase-orders", { ...filters, status }),
      queryFn: ({ signal }: { signal: AbortSignal }) => getOrders({ ...filters, status }, signal),
      placeholderData: keepPreviousData,
      enabled,
    })),
  });

  return Object.fromEntries(
    purchaseOrderStatuses.map((status, index) => {
      const query = results[index];
      return [status, { rows: query.data?.data ?? [], total: query.data?.meta?.total ?? 0, query }];
    }),
  ) as Record<TPurchaseOrderStatus, TStatusResult>;
}

export function useOrderPage(filters: TOrderQuery, enabled = true) {
  const keys = usePurchaseOrderKeys();
  return useQuery({
    queryKey: keys.list("purchase-orders", { ...filters }),
    queryFn: ({ signal }) => getOrders(filters, signal),
    placeholderData: keepPreviousData,
    enabled,
  });
}

export function usePurchaseOrder(id: string, enabled = true) {
  const keys = usePurchaseOrderKeys();
  return useQuery({
    queryKey: keys.detail("purchase-orders", id),
    queryFn: ({ signal }) => getPurchaseOrder(id, signal),
    enabled: enabled && id !== "",
  });
}

export function useProductLookup(warehouseId: string, search = "") {
  const keys = usePurchaseOrderKeys();
  return useQuery({
    queryKey: keys.custom("products", "lookup", warehouseId, { search }),
    queryFn: ({ signal }) => getProductLookup({ warehouseId, search }, signal),
    placeholderData: keepPreviousData,
    enabled: warehouseId !== "",
  });
}

export function useBuyingPrices(enabled: boolean, search = "") {
  const keys = usePurchaseOrderKeys();
  return useQuery({
    queryKey: keys.custom("products", "buying-prices", { search }),
    queryFn: ({ signal }) => getBuyingPrices(search, signal),
    placeholderData: keepPreviousData,
    enabled,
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

// Creates a new order, or saves a draft again when `orderId` is given.
export function useSaveOrder() {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (input: {
      orderId?: string;
      values: TPurchaseOrderFormValues;
      idempotencyKey: string;
    }) =>
      input.orderId
        ? updatePurchaseOrder(input.orderId, input.values)
        : createPurchaseOrder(input.values, input.idempotencyKey),
    onSuccess: refresh,
    meta: { showsErrorInPlace: true },
  });
}

export function useOrderCommand(id: string) {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (input: { command: TOrderCommand; reason?: string }) =>
      runOrderCommand(id, input.command, input.reason),
    // A 409 means another person moved the order first; the page then shows the new status.
    onSettled: refresh,
    meta: { showsErrorInPlace: true },
  });
}

// Sends a draft on. Someone who may approve this amount approves it in the same step.
export function useSendOrder(id: string) {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: async (input: { approves: boolean }) => {
      const sent = await runOrderCommand(id, "submit");
      return input.approves ? runOrderCommand(id, "approve") : sent;
    },
    onSettled: refresh,
    meta: { showsErrorInPlace: true },
  });
}

export function usePhoneResponse(id: string) {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (response: TPhoneResponse) => recordPhoneResponse(id, response),
    onSettled: refresh,
    meta: { showsErrorInPlace: true },
  });
}
