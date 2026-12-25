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
import type {
  TOrderPageQuery,
  TSalesOrderFilters,
  TSalesOrderFormValues,
} from "../sales-orders.types";
import {
  createSalesOrder,
  getBuyingPrice,
  getDeliveryAttempts,
  getOrderPage,
  getProductLookup,
  getProductStock,
  getSalesOrder,
  getSalesOrders,
  getShop,
  getShopChoices,
  getStaffMembers,
  runSalesOrderCommand,
  type TOrderCommandInput,
} from "./sales-orders.service";

function useSalesOrderKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useOrderPage(filters: TOrderPageQuery) {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.list("sales-orders", { ...filters }),
    queryFn: ({ signal }) => getOrderPage(filters, signal),
    placeholderData: keepPreviousData,
  });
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
    enabled: id !== "",
  });
}

export function useDeliveryAttempts(salesOrderId: string) {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.custom("deliveries", "of-order", salesOrderId),
    queryFn: ({ signal }) => getDeliveryAttempts(salesOrderId, signal),
  });
}

export function useProductLookup(warehouseId: string, search = "") {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.custom("products", "for-selling", warehouseId, { search }),
    queryFn: ({ signal }) => getProductLookup({ warehouseId, search }, signal),
    placeholderData: keepPreviousData,
    enabled: warehouseId !== "",
  });
}

export function useBuyingPrice(productId: string, enabled: boolean) {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.custom("products", "buying-price", productId),
    queryFn: ({ signal }) => getBuyingPrice(productId, signal),
    enabled: enabled && productId !== "",
  });
}

export function useShopChoices(search: string) {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.custom("shops", "choices", { search }),
    queryFn: ({ signal }) => getShopChoices(search, signal),
    placeholderData: keepPreviousData,
  });
}

export function useOrderShop(shopId: string) {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.custom("shops", "for-order", shopId),
    queryFn: ({ signal }) => getShop(shopId, signal),
    enabled: shopId !== "",
  });
}

// The shelves of every product on an order, asked for together.
export function useProductStocks(productIds: string[]) {
  const keys = useSalesOrderKeys();
  return useQueries({
    queries: productIds.map((productId) => ({
      queryKey: keys.custom("inventory", "shelves-to-sell", productId),
      queryFn: ({ signal }: { signal: AbortSignal }) => getProductStock(productId, signal),
    })),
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
    mutationFn: (input: { values: TSalesOrderFormValues; idempotencyKey: string }) =>
      createSalesOrder(input.values, input.idempotencyKey),
    onSuccess: refresh,
    meta: { showsErrorInPlace: true },
  });
}

export function useSalesOrderCommand(id: string) {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: (input: TOrderCommandInput) => runSalesOrderCommand(id, input),
    // A 409 means someone else moved the order first; the reload shows the new status.
    onSettled: refresh,
    meta: { showsErrorInPlace: true },
  });
}

export function useStaffMembers() {
  const keys = useSalesOrderKeys();
  return useQuery({
    queryKey: keys.custom("members", "staff"),
    queryFn: ({ signal }) => getStaffMembers(signal),
  });
}
