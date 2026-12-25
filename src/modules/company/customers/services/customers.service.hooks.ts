"use client";

import {
  keepPreviousData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TCreditTermsBody, TNewShop, TShopFilters } from "../customers.types";
import {
  createShop,
  getShop,
  getShopLedger,
  getShops,
  getShopSellers,
  updateCreditTerms,
} from "./customers.service";

function useShopKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

export function useShops(filters: TShopFilters) {
  const keys = useShopKeys();
  return useInfiniteQuery({
    queryKey: keys.list("shops", { ...filters }),
    queryFn: ({ pageParam, signal }) => getShops({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
    placeholderData: keepPreviousData,
  });
}

export function useShop(shopId: string) {
  const keys = useShopKeys();
  return useQuery({
    queryKey: keys.detail("shops", shopId),
    queryFn: ({ signal }) => getShop(shopId, signal),
  });
}

export function useShopLedger(shopId: string) {
  const keys = useShopKeys();
  return useQuery({
    // Its own key: the payment screen caches the same address in another shape.
    queryKey: keys.custom("shops", "history", shopId),
    queryFn: ({ signal }) => getShopLedger(shopId, signal),
  });
}

export function useShopSellers(enabled: boolean) {
  const keys = useShopKeys();
  return useQuery({
    queryKey: keys.custom("members", "shop-sellers"),
    queryFn: ({ signal }) => getShopSellers(signal),
    enabled,
  });
}

// Lists, the shop and its bills all sit under "shops".
function useRefreshShops() {
  const queryClient = useQueryClient();
  const keys = useShopKeys();
  return () => queryClient.invalidateQueries({ queryKey: [...keys.root, "shops"] });
}

export function useCreateShop() {
  const refresh = useRefreshShops();
  return useMutation({
    mutationFn: (body: TNewShop) => createShop(body),
    onSuccess: refresh,
    meta: { showsErrorInPlace: true },
  });
}

export function useUpdateCreditTerms(shopId: string) {
  const refresh = useRefreshShops();
  return useMutation({
    mutationFn: (body: TCreditTermsBody) => updateCreditTerms(shopId, body),
    onSuccess: refresh,
    meta: { showsErrorInPlace: true },
  });
}
