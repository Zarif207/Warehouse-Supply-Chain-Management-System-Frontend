import { z } from "zod";
import { apiClient } from "@/lib/apiClient";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import { dhakaDay } from "../money";
import {
  invoiceDetailSchema,
  invoiceRowSchema,
  orderMoneySchema,
  paymentResultSchema,
  shopAccountSchema,
  shopContactSchema,
  type TInvoiceDetail,
  type TInvoiceRow,
  type TOrderMoney,
  type TPaymentBody,
  type TPaymentResult,
  type TShopAccount,
  type TShopContact,
} from "../invoices.types";

const PAGE_SIZE = 24;

export async function getInvoices(
  params: { search: string; page: number },
  signal?: AbortSignal,
): Promise<TApiResult<TInvoiceRow[], TOffsetMeta>> {
  return apiClient<TInvoiceRow[], TOffsetMeta>("/invoices", {
    query: {
      search: params.search.trim() || undefined,
      page: params.page,
      limit: PAGE_SIZE,
      sortBy: "createdAt",
      sortOrder: "desc",
    },
    signal,
    schema: z.array(invoiceRowSchema),
  });
}

// Every current invoice made on `sinceDay` or later, newest first, for the chart of the last days.
// The list has no date filter, so pages are read until an older invoice shows up.
export async function getInvoicesSince(
  sinceDay: string,
  signal?: AbortSignal,
): Promise<TInvoiceRow[]> {
  const rows: TInvoiceRow[] = [];
  for (let page = 1; page <= 10; page += 1) {
    const result = await apiClient<TInvoiceRow[], TOffsetMeta>("/invoices", {
      query: { page, limit: 100, sortBy: "createdAt", sortOrder: "desc" },
      signal,
      schema: z.array(invoiceRowSchema),
    });
    rows.push(...result.data);
    const oldest = result.data.at(-1);
    const hasMore = result.meta !== null && page < result.meta.totalPages;
    if (!hasMore || !oldest || dhakaDay(oldest.createdAt) < sinceDay) break;
  }
  return rows.filter((row) => row.isCurrent && dhakaDay(row.createdAt) >= sinceDay);
}

export async function getInvoice(id: string, signal?: AbortSignal): Promise<TInvoiceDetail> {
  return (
    await apiClient<TInvoiceDetail>(`/invoices/${id}`, { signal, schema: invoiceDetailSchema })
  ).data;
}

export async function getOrderMoney(orderId: string, signal?: AbortSignal): Promise<TOrderMoney> {
  return (
    await apiClient<TOrderMoney>(`/sales-orders/${orderId}`, { signal, schema: orderMoneySchema })
  ).data;
}

export async function getShopAccount(shopId: string, signal?: AbortSignal): Promise<TShopAccount> {
  return (
    await apiClient<TShopAccount>(`/shops/${shopId}/payments`, {
      signal,
      schema: shopAccountSchema,
    })
  ).data;
}

export async function getShopContact(shopId: string, signal?: AbortSignal): Promise<TShopContact> {
  return (await apiClient<TShopContact>(`/shops/${shopId}`, { signal, schema: shopContactSchema }))
    .data;
}

// The caller keeps one key for one typed payment, so a second press cannot save it twice.
export async function recordPayment(
  shopId: string,
  body: TPaymentBody,
  idempotencyKey: string,
): Promise<TPaymentResult> {
  return (
    await apiClient<TPaymentResult>(`/shops/${shopId}/payments`, {
      method: "POST",
      body,
      idempotencyKey,
      schema: paymentResultSchema,
    })
  ).data;
}
