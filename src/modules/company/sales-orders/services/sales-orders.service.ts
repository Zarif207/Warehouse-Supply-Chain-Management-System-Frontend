import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  deliveryAttemptSchema,
  orderShopSchema,
  productLookupSchema,
  productStockSchema,
  salesOrderDetailSchema,
  salesOrderRowSchema,
  type TDeliveryAttempt,
  type TOrderPageQuery,
  type TOrderShop,
  type TProductLookup,
  type TProductStock,
  type TSalesOrderDetail,
  type TSalesOrderFilters,
  type TSalesOrderFormValues,
  type TSalesOrderRow,
} from "../sales-orders.types";

const PAGE_SIZE = 20;

export type TSalesOrderListParams = TSalesOrderFilters & { page: number };

// One page of the list screen.
export async function getOrderPage(
  params: TOrderPageQuery,
  signal?: AbortSignal,
): Promise<TApiResult<TSalesOrderRow[], TOffsetMeta>> {
  const { search, warehouseId, status, overdue, page, limit } = params;
  return apiClient<TSalesOrderRow[], TOffsetMeta>("/sales-orders", {
    query: {
      page,
      limit,
      search: search.trim() || undefined,
      warehouseId: warehouseId || undefined,
      status,
      due: overdue ? "overdue" : undefined,
      sortBy: "createdAt",
      sortOrder: "desc",
    },
    signal,
    schema: z.array(salesOrderRowSchema),
  });
}

// Mock only, for the screens of a later step that still page through everything.
function matches(row: TSalesOrderRow, filters: TSalesOrderFilters) {
  if (filters.warehouseId !== "all" && row.warehouse.id !== filters.warehouseId) return false;
  if (filters.status !== "all" && row.status !== filters.status) return false;
  if (filters.due === "overdue" && !row.isOverdue) return false;
  const needle = filters.query.trim().toLowerCase();
  return !needle || `${row.soNumber} ${row.shop.name}`.toLowerCase().includes(needle);
}

export async function getSalesOrders(
  params: TSalesOrderListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TSalesOrderRow[], TOffsetMeta>> {
  const { page, ...filters } = params;
  if (env.apiMocks) {
    return loadMockRecords<TSalesOrderRow>("sales-orders", {
      page,
      limit: PAGE_SIZE,
      filter: (row) => matches(row, filters),
    });
  }
  return apiClient<TSalesOrderRow[], TOffsetMeta>("/sales-orders", {
    query: {
      page,
      limit: PAGE_SIZE,
      search: filters.query.trim() || undefined,
      warehouseId: filters.warehouseId === "all" ? undefined : filters.warehouseId,
      status: filters.status === "all" ? undefined : filters.status,
      due: filters.due === "all" ? undefined : filters.due,
    },
    signal,
    schema: z.array(salesOrderRowSchema),
  });
}

export async function getSalesOrder(id: string, signal?: AbortSignal): Promise<TSalesOrderDetail> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TSalesOrderDetail>("sales-orders.details", {
      limit: 1000,
    });
    const order = data.find((item) => item.id === id);
    if (!order) {
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Sales order not found." });
    }
    return order;
  }
  return (
    await apiClient<TSalesOrderDetail>(`/sales-orders/${id}`, {
      signal,
      schema: salesOrderDetailSchema,
    })
  ).data;
}

export async function getDeliveryAttempts(
  salesOrderId: string,
  signal?: AbortSignal,
): Promise<TDeliveryAttempt[]> {
  return (
    await apiClient<TDeliveryAttempt[]>("/deliveries", {
      query: { salesOrderId, limit: 20, sortBy: "createdAt", sortOrder: "asc" },
      signal,
      schema: z.array(deliveryAttemptSchema),
    })
  ).data;
}

// What can be sold from one warehouse, with the selling price.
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

// Only the owner and managers get a buying price; it warns about selling below cost.
export async function getBuyingPrice(
  productId: string,
  signal?: AbortSignal,
): Promise<string | null> {
  const schema = z.object({ buyingPrice: z.string().nullable() });
  return (await apiClient<z.infer<typeof schema>>(`/products/${productId}`, { signal, schema }))
    .data.buyingPrice;
}

export async function getShopChoices(search: string, signal?: AbortSignal): Promise<TOrderShop[]> {
  return (
    await apiClient<TOrderShop[]>("/shops", {
      query: { search: search.trim() || undefined, limit: 50, sortBy: "name", sortOrder: "asc" },
      signal,
      schema: z.array(orderShopSchema),
    })
  ).data;
}

export async function getShop(shopId: string, signal?: AbortSignal): Promise<TOrderShop> {
  return (await apiClient<TOrderShop>(`/shops/${shopId}`, { signal, schema: orderShopSchema }))
    .data;
}

export async function getProductStock(
  productId: string,
  signal?: AbortSignal,
): Promise<TProductStock> {
  return (
    await apiClient<TProductStock>(`/inventory/products/${productId}`, {
      signal,
      schema: productStockSchema,
    })
  ).data;
}

// The same key for the same order makes a double press create one order only.
export async function createSalesOrder(
  values: TSalesOrderFormValues,
  idempotencyKey: string,
): Promise<TSalesOrderDetail> {
  return (
    await apiClient<TSalesOrderDetail>("/sales-orders", {
      method: "POST",
      body: values,
      idempotencyKey,
      schema: salesOrderDetailSchema,
    })
  ).data;
}

export type TOrderCommandInput =
  { command: "confirm"; creditOverrideReason?: string } | { command: "cancel"; reason: string };

export async function runSalesOrderCommand(
  id: string,
  input: TOrderCommandInput,
): Promise<TSalesOrderDetail> {
  const { command, ...body } = input;
  return (
    await apiClient<TSalesOrderDetail>(`/sales-orders/${id}/${command}`, {
      method: "POST",
      body,
      schema: salesOrderDetailSchema,
    })
  ).data;
}

export type TStaffMember = { id: string; name: string };

// Staff who can deliver or count. Used by screens of other modules.
export async function getStaffMembers(signal?: AbortSignal): Promise<TStaffMember[]> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TStaffMember & { role: string; status: string }>(
      "members",
      { limit: 200 },
    );
    return data.filter((member) => member.role === "STAFF" && member.status === "ACTIVE");
  }
  return (
    await apiClient<TStaffMember[]>("/members", {
      // A list answers at most 100 rows; more than that is a validation error.
      query: { role: "STAFF", status: "ACTIVE", limit: 100 },
      signal,
      schema: z.array(z.object({ id: z.string(), name: z.string() })),
    })
  ).data;
}
