import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { ApiError } from "@/lib/apiError";
import { loadMock, loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  supplierPayablesSchema,
  type TSupplierPayables,
} from "../../company/suppliers/suppliers.types";
import {
  portalDashboardSchema,
  portalOrderSchema,
  type TPortalDashboard,
  type TPortalOrder,
} from "../portal.types";

const PAGE_SIZE = 20;

// The supplier can belong to several companies, so every call names the company it is for. The
// header picker chooses it (assumed: `companyId` query parameter).
type TCompanyScope = { companyId: string };

export async function getPortalOrders(
  scope: TCompanyScope,
  status: string,
  page: number,
  signal?: AbortSignal,
): Promise<TApiResult<TPortalOrder[], TOffsetMeta>> {
  if (env.apiMocks) {
    return loadMockRecords<TPortalOrder>("portal.purchase-orders", {
      page,
      limit: PAGE_SIZE,
      filter: (order) => status === "all" || order.status === status,
    });
  }
  return apiClient<TPortalOrder[], TOffsetMeta>("/portal/purchase-orders", {
    query: {
      companyId: scope.companyId,
      page,
      limit: PAGE_SIZE,
      status: status === "all" ? undefined : status,
    },
    signal,
    schema: z.array(portalOrderSchema),
  });
}

export async function getPortalOrder(
  scope: TCompanyScope,
  id: string,
  signal?: AbortSignal,
): Promise<TPortalOrder> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TPortalOrder>("portal.purchase-orders", { limit: 100 });
    const order = data.find((item) => item.id === id);
    if (!order) throw new ApiError({ status: 404, code: "NOT_FOUND", message: "Order not found." });
    return order;
  }
  return (
    await apiClient<TPortalOrder>(`/portal/purchase-orders/${id}`, {
      query: { companyId: scope.companyId },
      signal,
      schema: portalOrderSchema,
    })
  ).data;
}

export async function getPortalDashboard(
  scope: TCompanyScope,
  signal?: AbortSignal,
): Promise<TPortalDashboard> {
  if (env.apiMocks) return (await loadMock<TPortalDashboard>("portal.dashboard")).data;
  return (
    await apiClient<TPortalDashboard>("/portal/dashboard", {
      query: { companyId: scope.companyId },
      signal,
      schema: portalDashboardSchema,
    })
  ).data;
}

export async function getPortalPayables(
  scope: TCompanyScope,
  signal?: AbortSignal,
): Promise<TSupplierPayables> {
  if (env.apiMocks) return (await loadMock<TSupplierPayables>("portal.payables")).data;
  return (
    await apiClient<TSupplierPayables>("/portal/payables", {
      query: { companyId: scope.companyId },
      signal,
      schema: supplierPayablesSchema,
    })
  ).data;
}

export type TPortalAnswer =
  | { kind: "accept"; promisedDeliveryDate: string }
  | { kind: "decline"; reason: string }
  | { kind: "change-date"; promisedDeliveryDate: string };

export async function answerPortalOrder(
  scope: TCompanyScope,
  id: string,
  answer: TPortalAnswer,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand(
      answer.kind === "accept"
        ? "portal.purchase-orders.accept"
        : answer.kind === "decline"
          ? "portal.purchase-orders.decline"
          : "portal.purchase-orders.promised-date",
    );
    return;
  }
  const query = { companyId: scope.companyId };
  if (answer.kind === "accept") {
    await apiClient(`/portal/purchase-orders/${id}/accept`, {
      method: "POST",
      query,
      body: { promisedDeliveryDate: answer.promisedDeliveryDate },
    });
  } else if (answer.kind === "decline") {
    await apiClient(`/portal/purchase-orders/${id}/decline`, {
      method: "POST",
      query,
      body: { reason: answer.reason },
    });
  } else {
    await apiClient(`/portal/purchase-orders/${id}/promised-date`, {
      method: "PATCH",
      query,
      body: { promisedDeliveryDate: answer.promisedDeliveryDate },
    });
  }
}
