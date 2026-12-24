import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  productLookupSchema,
  salesOrderDetailSchema,
  salesOrderRowSchema,
  type TProductLookup,
  type TSalesOrderDetail,
  type TSalesOrderFilters,
  type TSalesOrderFormValues,
  type TSalesOrderRow,
} from "../sales-orders.types";

const PAGE_SIZE = 20;

export type TSalesOrderListParams = TSalesOrderFilters & { page: number };

// Mock only: the real server filters, so this mirrors the filters of the page.
function matches(row: TSalesOrderRow, filters: TSalesOrderFilters) {
  if (filters.warehouseId !== "all" && row.warehouse.id !== filters.warehouseId) return false;
  if (filters.status !== "all" && row.status !== filters.status) return false;
  if (filters.due === "overdue" && !row.isOverdue) return false;
  if (
    filters.due === "today" &&
    row.requestedDeliveryDate !== new Date().toISOString().slice(0, 10)
  ) {
    return false;
  }
  if (filters.rep === "phone" && row.salesRep) return false;
  if (filters.rep !== "all" && filters.rep !== "phone" && row.salesRep?.id !== filters.rep) {
    return false;
  }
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
      salesRepId: filters.rep === "all" || filters.rep === "phone" ? undefined : filters.rep,
      phoneOrders: filters.rep === "phone" ? true : undefined,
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

// The order form's product picker: sellable pieces and the selling price.
export async function getProductLookup(signal?: AbortSignal): Promise<TProductLookup[]> {
  if (env.apiMocks) {
    const { loadMock } = await import("@/lib/mockAdapter");
    return (await loadMock<TProductLookup[]>("products.lookup")).data;
  }
  return (
    await apiClient<TProductLookup[]>("/products/lookup", {
      query: { limit: 200 },
      signal,
      schema: z.array(productLookupSchema),
    })
  ).data;
}

export async function createSalesOrder(values: TSalesOrderFormValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("sales-orders.create");
    return;
  }
  await apiClient("/sales-orders", { method: "POST", body: values });
}

type TCommand = "confirm" | "reduce" | "cancel" | "start-picking";

export type TOrderCommandInput =
  | { command: "confirm"; creditOverrideReason?: string }
  | { command: "reduce"; lines: { salesOrderItemId: string; quantityOrdered: number }[] }
  | { command: "cancel"; reason: string }
  | { command: "start-picking" };

const commandMocks: Record<TCommand, string> = {
  confirm: "sales-orders.confirm",
  reduce: "sales-orders.reduce",
  cancel: "sales-orders.cancel",
  "start-picking": "sales-orders.start-picking",
};

export async function runSalesOrderCommand(id: string, input: TOrderCommandInput): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(commandMocks[input.command]);
    return;
  }
  const { command, ...body } = input;
  await apiClient(`/sales-orders/${id}/${command}`, {
    method: "POST",
    body: Object.keys(body).length > 0 ? body : undefined,
  });
}

// Assigns the delivery to a staff member; the backend creates the delivery record.
export async function assignDelivery(id: string, assignedToMemberId: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("sales-orders.deliveries.create");
    return;
  }
  await apiClient(`/sales-orders/${id}/deliveries`, {
    method: "POST",
    body: { assignedToMemberId },
  });
}

export type TStaffMember = { id: string; name: string };

// Staff who can deliver an order. Needs `GET /members?role=STAFF`.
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
      query: { role: "STAFF", status: "ACTIVE", limit: 200 },
      signal,
      schema: z.array(z.object({ id: z.string(), name: z.string() })),
    })
  ).data;
}
