"use client";

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createApiKeys } from "@/configs/api_keys";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { createShop, getShop, getShops, updateCreditTerms, updateShop } from "./shops.service";
import type { TShopFilters, TShopFormValues } from "../shops.types";

function useShopKeys() {
  const { activeCompany, role } = useWorkspaceSession();
  return createApiKeys({ companyId: activeCompany.id, role });
}

// Pages of shops for the list. The filters are part of the key, so a new filter starts at page 1.
export function useShops(filters: TShopFilters) {
  const keys = useShopKeys();
  return useInfiniteQuery({
    queryKey: keys.list("shops", { q: filters.query, dues: filters.dues }),
    queryFn: ({ pageParam, signal }) => getShops({ ...filters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.meta && last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined,
  });
}

export function useShop(shopId: string) {
  const keys = useShopKeys();
  return useQuery({
    queryKey: keys.detail("shops", shopId),
    queryFn: ({ signal }) => getShop(shopId, signal),
  });
}

function useRefreshShops() {
  const queryClient = useQueryClient();
  const keys = useShopKeys();
  return () => queryClient.invalidateQueries({ queryKey: [...keys.root, "shops"] });
}

export function useCreateShop() {
  const refresh = useRefreshShops();
  return useMutation({
    mutationFn: (values: TShopFormValues) => createShop(values),
    onSuccess: refresh,
  });
}

export function useUpdateShop(shopId: string) {
  const refresh = useRefreshShops();
  return useMutation({
    mutationFn: (values: TShopFormValues) => updateShop(shopId, values),
    onSuccess: refresh,
  });
}

export function useUpdateCreditTerms(shopId: string) {
  const refresh = useRefreshShops();
  return useMutation({
    mutationFn: (terms: { creditLimit: string; paymentTermsDays: number }) =>
      updateCreditTerms(shopId, terms),
    onSuccess: refresh,
  });
}
