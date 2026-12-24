import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  purchaseOrderDetailSchema,
  purchaseOrderRowSchema,
  reorderSuggestionSchema,
  type TPhoneResponse,
  type TPurchaseOrderDetail,
  type TPurchaseOrderFilters,
  type TPurchaseOrderFormValues,
  type TPurchaseOrderRow,
  type TReorderSuggestion,
} from "../purchase-orders.types";

const PAGE_SIZE = 20;

export type TPurchaseOrderListParams = TPurchaseOrderFilters & { page: number };

// Mock only: the real server filters, so this mirrors the filters of the page.
function matchesFilters(row: TPurchaseOrderRow, filters: TPurchaseOrderFilters) {
  if (filters.status !== "all" && row.status !== filters.status) return false;
  if (filters.supplierId && row.supplier.id !== filters.supplierId) return false;
  const needle = filters.query.trim().toLowerCase();
  if (!needle) return true;
  return `${row.poNumber} ${row.supplier.name} ${row.warehouse.name}`
    .toLowerCase()
    .includes(needle);
}

export async function getPurchaseOrders(
  params: TPurchaseOrderListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TPurchaseOrderRow[], TOffsetMeta>> {
  const { page, query, status, supplierId } = params;
  if (env.apiMocks) {
    return loadMockRecords<TPurchaseOrderRow>("purchase-orders", {
      page,
      limit: PAGE_SIZE,
      filter: (row) => matchesFilters(row, { query, status, supplierId }),
    });
  }
  return apiClient<TPurchaseOrderRow[], TOffsetMeta>("/purchase-orders", {
    query: {
      page,
      limit: PAGE_SIZE,
      search: query.trim() || undefined,
      status: status === "all" ? undefined : status,
      supplierId,
    },
    signal,
    schema: z.array(purchaseOrderRowSchema),
  });
}

export async function getPurchaseOrder(
  id: string,
  signal?: AbortSignal,
): Promise<TPurchaseOrderDetail> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TPurchaseOrderDetail>("purchase-orders.details", {
      limit: 1000,
    });
    const order = data.find((item) => item.id === id);
    if (!order) {
      throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Purchase order not found." });
    }
    return order;
  }
  return (
    await apiClient<TPurchaseOrderDetail>(`/purchase-orders/${id}`, {
      signal,
      schema: purchaseOrderDetailSchema,
    })
  ).data;
}

export async function getReorderSuggestions(
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TReorderSuggestion[], TOffsetMeta>> {
  if (env.apiMocks) {
    return loadMockRecords<TReorderSuggestion>("reorder-suggestions", { page, limit: PAGE_SIZE });
  }
  return apiClient<TReorderSuggestion[], TOffsetMeta>("/reorder-suggestions", {
    query: { page, limit: PAGE_SIZE },
    signal,
    schema: z.array(reorderSuggestionSchema),
  });
}

export async function createPurchaseOrder(values: TPurchaseOrderFormValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("purchase-orders.create");
    return;
  }
  await apiClient("/purchase-orders", { method: "POST", body: values });
}

type TCommand = "submit" | "approve" | "send-back" | "cancel" | "close";

const commandMocks: Record<TCommand, string> = {
  submit: "purchase-orders.submit",
  approve: "purchase-orders.approve",
  "send-back": "purchase-orders.send-back",
  cancel: "purchase-orders.cancel",
  close: "purchase-orders.close",
};

// `submit` and `approve` have no body; the others carry the reason the audit trail shows.
export async function runOrderCommand(
  id: string,
  command: TCommand,
  reason?: string,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(commandMocks[command]);
    return;
  }
  await apiClient(`/purchase-orders/${id}/${command}`, {
    method: "POST",
    body: reason === undefined ? undefined : { reason },
  });
}

// F8: the manager records what the supplier said on the phone.
export async function recordPhoneResponse(id: string, response: TPhoneResponse): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(
      response.accepted ? "purchase-orders.phone-accept" : "purchase-orders.phone-decline",
    );
    return;
  }
  await apiClient(`/purchase-orders/${id}/phone-response`, { method: "POST", body: response });
}
