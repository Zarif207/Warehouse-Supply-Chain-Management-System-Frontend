import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import { isOverdue, isOverLimit, hasAdvance, hasDue } from "../shop-credit";
import { shopSchema, type TShop, type TShopFilters, type TShopFormValues } from "../shops.types";

const SHOPS_PAGE_SIZE = 20;

export type TShopListParams = TShopFilters & { page: number };

// Mock only: the real server filters, so this mirrors the filters of the page.
function matchesFilters(shop: TShop, filters: TShopFilters) {
  const { query, dues } = filters;
  if (dues === "due" && !hasDue(shop)) return false;
  if (dues === "over" && !isOverLimit(shop)) return false;
  if (dues === "overdue" && !isOverdue(shop)) return false;
  if (dues === "balance" && !hasAdvance(shop)) return false;
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [shop.name, shop.area, shop.phone, shop.contactPerson].some((value) =>
    (value ?? "").toLowerCase().includes(needle),
  );
}

// Lists shops, one page at a time. `q` and `dues` filter on the server.
export async function getShops(
  params: TShopListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TShop[], TOffsetMeta>> {
  const { page, query, dues } = params;
  if (env.apiMocks) {
    return loadMockRecords<TShop>("shops", {
      page,
      limit: SHOPS_PAGE_SIZE,
      filter: (shop) => matchesFilters(shop, { query, dues }),
    });
  }
  return apiClient<TShop[], TOffsetMeta>("/shops", {
    query: {
      page,
      limit: SHOPS_PAGE_SIZE,
      q: query.trim() || undefined,
      dues: dues === "all" ? undefined : dues,
    },
    signal,
    schema: z.array(shopSchema),
  });
}

export async function getShop(shopId: string, signal?: AbortSignal): Promise<TShop> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TShop>("shops", { page: 1, limit: 1000 });
    const found = data.find((shop) => shop.id === shopId);
    if (!found) {
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Shop not found." });
    }
    return found;
  }
  return (await apiClient<TShop>(`/shops/${shopId}`, { signal, schema: shopSchema })).data;
}

// Empty optional text is sent as null, so a cleared field really clears it.
function toBody(values: TShopFormValues) {
  return {
    name: values.name,
    contactPerson: values.contactPerson || null,
    phone: values.phone,
    email: values.email || null,
    area: values.area || null,
    homeWarehouseId: values.homeWarehouseId,
    ...(values.creditLimit === undefined ? {} : { creditLimit: values.creditLimit }),
    ...(values.paymentTermsDays === undefined ? {} : { paymentTermsDays: values.paymentTermsDays }),
  };
}

export async function createShop(values: TShopFormValues): Promise<TShop> {
  if (env.apiMocks) return (await loadMockCommand<TShop>("shops.create")).data;
  return (
    await apiClient<TShop>("/shops", { method: "POST", body: toBody(values), schema: shopSchema })
  ).data;
}

// Profile fields only. Credit terms have their own endpoint and their own permission.
export async function updateShop(shopId: string, values: TShopFormValues): Promise<TShop> {
  if (env.apiMocks) return (await loadMockCommand<TShop>("shops.update")).data;
  const profile = toBody({ ...values, creditLimit: undefined, paymentTermsDays: undefined });
  return (
    await apiClient<TShop>(`/shops/${shopId}`, {
      method: "PATCH",
      body: profile,
      schema: shopSchema,
    })
  ).data;
}

export async function updateCreditTerms(
  shopId: string,
  terms: { creditLimit: string; paymentTermsDays: number },
): Promise<TShop> {
  if (env.apiMocks) return (await loadMockCommand<TShop>("shops.credit-terms")).data;
  return (
    await apiClient<TShop>(`/shops/${shopId}/credit-terms`, {
      method: "PATCH",
      body: terms,
      schema: shopSchema,
    })
  ).data;
}
