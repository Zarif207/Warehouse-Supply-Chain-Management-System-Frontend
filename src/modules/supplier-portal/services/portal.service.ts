import { z } from "zod";
import { apiClient } from "@/lib/apiClient";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  portalDashboardSchema,
  portalOrderSchema,
  type TPortalAnswer,
  type TPortalDashboard,
  type TPortalOrder,
  type TPortalOrderQuery,
} from "../portal.types";

// No portal call names a company: the backend answers for the company chosen in the session.

export async function getPortalOrders(
  params: TPortalOrderQuery,
  signal?: AbortSignal,
): Promise<TApiResult<TPortalOrder[], TOffsetMeta>> {
  const { status, search, sortOrder = "desc", page, limit } = params;
  return apiClient<TPortalOrder[], TOffsetMeta>("/portal/purchase-orders", {
    query: {
      status,
      search: search?.trim() || undefined,
      sortBy: "sentAt",
      sortOrder,
      page,
      limit,
    },
    signal,
    schema: z.array(portalOrderSchema),
  });
}

export async function getPortalOrder(id: string, signal?: AbortSignal): Promise<TPortalOrder> {
  return (
    await apiClient<TPortalOrder>(`/portal/purchase-orders/${id}`, {
      signal,
      schema: portalOrderSchema,
    })
  ).data;
}

export async function getPortalDashboard(signal?: AbortSignal): Promise<TPortalDashboard> {
  return (
    await apiClient<TPortalDashboard>("/portal/dashboard", {
      signal,
      schema: portalDashboardSchema,
    })
  ).data;
}

export async function answerPortalOrder(id: string, answer: TPortalAnswer): Promise<TPortalOrder> {
  const { kind, ...body } = answer;
  return (
    await apiClient<TPortalOrder>(`/portal/purchase-orders/${id}/${kind}`, {
      method: "POST",
      body,
      schema: portalOrderSchema,
    })
  ).data;
}
