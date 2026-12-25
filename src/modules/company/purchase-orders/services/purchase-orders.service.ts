import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  productLookupSchema,
  purchaseOrderDetailSchema,
  purchaseOrderRowSchema,
  reorderSuggestionSchema,
  type TOrderQuery,
  type TOrderSort,
  type TPhoneResponse,
  type TProductLookup,
  type TPurchaseOrderDetail,
  type TPurchaseOrderFormValues,
  type TPurchaseOrderRow,
  type TReorderSuggestion,
} from "../purchase-orders.types";

const sorts: Record<TOrderSort, { sortBy: string; sortOrder: string }> = {
  newest: { sortBy: "createdAt", sortOrder: "desc" },
  oldest: { sortBy: "createdAt", sortOrder: "asc" },
  largest: { sortBy: "totalAmount", sortOrder: "desc" },
  wanted: { sortBy: "requestedDeliveryDate", sortOrder: "asc" },
};

export async function getOrders(
  params: TOrderQuery,
  signal?: AbortSignal,
): Promise<TApiResult<TPurchaseOrderRow[], TOffsetMeta>> {
  const { status, search, supplierId, sort, page, limit } = params;
  return apiClient<TPurchaseOrderRow[], TOffsetMeta>("/purchase-orders", {
    query: {
      status,
      search: search.trim() || undefined,
      supplierId: supplierId || undefined,
      ...sorts[sort],
      page,
      limit,
    },
    signal,
    schema: z.array(purchaseOrderRowSchema),
  });
}

export async function getPurchaseOrder(
  id: string,
  signal?: AbortSignal,
): Promise<TPurchaseOrderDetail> {
  return (
    await apiClient<TPurchaseOrderDetail>(`/purchase-orders/${id}`, {
      signal,
      schema: purchaseOrderDetailSchema,
    })
  ).data;
}

export async function getProductLookup(
  params: { warehouseId: string; search: string },
  signal?: AbortSignal,
): Promise<TProductLookup[]> {
  return (
    await apiClient<TProductLookup[]>("/products/lookup", {
      query: {
        warehouseId: params.warehouseId,
        search: params.search.trim() || undefined,
        // The most one call gives.
        limit: 200,
      },
      signal,
      schema: z.array(productLookupSchema),
    })
  ).data;
}

// The lookup above does not say what a product costs, and this call does.
export async function getBuyingPrices(search: string, signal?: AbortSignal) {
  return (
    await apiClient<{ id: string; buyingPrice: string | null }[]>("/products", {
      query: { search: search.trim() || undefined, limit: 100 },
      signal,
      schema: z.array(z.object({ id: z.string(), buyingPrice: z.string().nullable() })),
    })
  ).data;
}

export async function getReorderSuggestions(
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TReorderSuggestion[], TOffsetMeta>> {
  const limit = 20;
  if (env.apiMocks) {
    return loadMockRecords<TReorderSuggestion>("reorder-suggestions", { page, limit });
  }
  return apiClient<TReorderSuggestion[], TOffsetMeta>("/reorder-suggestions", {
    query: { page, limit },
    signal,
    schema: z.array(reorderSuggestionSchema),
  });
}

// The same key for the same order makes a double press create one order only.
export async function createPurchaseOrder(
  values: TPurchaseOrderFormValues,
  idempotencyKey: string | true = true,
): Promise<TPurchaseOrderDetail> {
  return (
    await apiClient<TPurchaseOrderDetail>("/purchase-orders", {
      method: "POST",
      body: values,
      idempotencyKey,
      schema: purchaseOrderDetailSchema,
    })
  ).data;
}

export async function updatePurchaseOrder(
  id: string,
  values: TPurchaseOrderFormValues,
): Promise<TPurchaseOrderDetail> {
  return (
    await apiClient<TPurchaseOrderDetail>(`/purchase-orders/${id}`, {
      method: "PATCH",
      body: values,
      schema: purchaseOrderDetailSchema,
    })
  ).data;
}

export type TOrderCommand = "submit" | "approve" | "send-back" | "cancel" | "close";

// `submit` and `approve` have no body; the others carry the reason the history shows.
export async function runOrderCommand(
  id: string,
  command: TOrderCommand,
  reason?: string,
): Promise<TPurchaseOrderDetail> {
  return (
    await apiClient<TPurchaseOrderDetail>(`/purchase-orders/${id}/${command}`, {
      method: "POST",
      body: reason ? { reason } : command === "submit" || command === "approve" ? undefined : {},
      schema: purchaseOrderDetailSchema,
    })
  ).data;
}

// The manager records what the supplier said on the phone.
export async function recordPhoneResponse(
  id: string,
  response: TPhoneResponse,
): Promise<TPurchaseOrderDetail> {
  return (
    await apiClient<TPurchaseOrderDetail>(`/purchase-orders/${id}/phone-response`, {
      method: "POST",
      body: response,
      schema: purchaseOrderDetailSchema,
    })
  ).data;
}
