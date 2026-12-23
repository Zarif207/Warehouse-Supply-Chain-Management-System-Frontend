import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMock, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  invoiceDetailSchema,
  invoiceRevisionSchema,
  invoiceRowSchema,
  type TInvoiceDetail,
  type TInvoiceFilters,
  type TInvoiceRevision,
  type TInvoiceRow,
} from "../invoices.types";

const PAGE_SIZE = 20;

export async function getInvoices(
  params: TInvoiceFilters & { page: number },
  signal?: AbortSignal,
): Promise<TApiResult<TInvoiceRow[], TOffsetMeta>> {
  const { page, query } = params;
  const needle = query.trim().toLowerCase();
  if (env.apiMocks) {
    return loadMockRecords<TInvoiceRow>("invoices", {
      page,
      limit: PAGE_SIZE,
      filter: (row) =>
        row.isCurrent &&
        (!needle ||
          `${row.invoiceNumber} ${row.salesOrder.soNumber} ${row.shopName}`
            .toLowerCase()
            .includes(needle)),
    });
  }
  return apiClient<TInvoiceRow[], TOffsetMeta>("/invoices", {
    query: { page, limit: PAGE_SIZE, search: query.trim() || undefined },
    signal,
    schema: z.array(invoiceRowSchema),
  });
}

export async function getInvoice(id: string, signal?: AbortSignal): Promise<TInvoiceDetail> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TInvoiceDetail>("invoices.details", { limit: 1000 });
    const invoice = data.find((item) => item.id === id);
    if (!invoice) {
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Invoice not found." });
    }
    return invoice;
  }
  return (
    await apiClient<TInvoiceDetail>(`/invoices/${id}`, { signal, schema: invoiceDetailSchema })
  ).data;
}

export async function getInvoiceRevisions(
  salesOrderId: string,
  invoiceNumber: string,
  signal?: AbortSignal,
): Promise<TInvoiceRevision[]> {
  if (env.apiMocks) {
    const { data } = await loadMock<TInvoiceRevision[]>("sales-orders.invoices");
    // The mock holds the versions of one order only (INV-5531).
    return data.filter((item) => item.invoiceNumber === invoiceNumber);
  }
  return (
    await apiClient<TInvoiceRevision[]>(`/sales-orders/${salesOrderId}/invoices`, {
      signal,
      schema: z.array(invoiceRevisionSchema),
    })
  ).data;
}
