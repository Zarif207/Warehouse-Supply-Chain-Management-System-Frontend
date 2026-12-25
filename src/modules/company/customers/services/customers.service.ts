import { z } from "zod";
import { apiClient } from "@/lib/apiClient";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  shopLedgerSchema,
  shopSchema,
  shopSellerSchema,
  type TCreditTermsBody,
  type TNewShop,
  type TShop,
  type TShopFilters,
  type TShopLedger,
  type TShopSeller,
} from "../customers.types";

export const SHOPS_PAGE_SIZE = 20;

export async function getShops(
  params: TShopFilters & { page: number },
  signal?: AbortSignal,
): Promise<TApiResult<TShop[], TOffsetMeta>> {
  const { page, search, dues } = params;
  return apiClient<TShop[], TOffsetMeta>("/shops", {
    query: {
      page,
      limit: SHOPS_PAGE_SIZE,
      search: search.trim() || undefined,
      dues: dues || undefined,
      sortBy: "name",
      sortOrder: "asc",
    },
    signal,
    schema: z.array(shopSchema),
  });
}

export async function getShop(shopId: string, signal?: AbortSignal): Promise<TShop> {
  return (await apiClient<TShop>(`/shops/${shopId}`, { signal, schema: shopSchema })).data;
}

export async function getShopLedger(shopId: string, signal?: AbortSignal): Promise<TShopLedger> {
  return (
    await apiClient<TShopLedger>(`/shops/${shopId}/payments`, {
      signal,
      schema: shopLedgerSchema,
    })
  ).data;
}

// The staff who can be named as the seller of a shop.
export async function getShopSellers(signal?: AbortSignal): Promise<TShopSeller[]> {
  return (
    await apiClient<TShopSeller[], TOffsetMeta>("/members", {
      query: { role: "STAFF", status: "ACTIVE", limit: 100 },
      signal,
      schema: z.array(shopSellerSchema),
    })
  ).data;
}

export async function createShop(body: TNewShop): Promise<TShop> {
  return (await apiClient<TShop>("/shops", { method: "POST", body, schema: shopSchema })).data;
}

export async function updateCreditTerms(shopId: string, body: TCreditTermsBody): Promise<TShop> {
  return (
    await apiClient<TShop>(`/shops/${shopId}/credit-terms`, {
      method: "PATCH",
      body,
      schema: shopSchema,
    })
  ).data;
}
