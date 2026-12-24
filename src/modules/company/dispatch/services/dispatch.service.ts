import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import type { TApiResult, TOffsetMeta } from "@/types/api/envelope";
import {
  deliverySchema,
  type TCompleteDeliveryValues,
  type TDelivery,
  type TFailureReason,
} from "../dispatch.types";

const PAGE_SIZE = 20;

// A tab asks for one or more delivery statuses; "ready" also includes failed deliveries to retry.
export type TDeliveryListParams = { statuses: string[]; page: number };

export async function getDeliveries(
  params: TDeliveryListParams,
  signal?: AbortSignal,
): Promise<TApiResult<TDelivery[], TOffsetMeta>> {
  const { statuses, page } = params;
  if (env.apiMocks) {
    return loadMockRecords<TDelivery>("deliveries", {
      page,
      limit: PAGE_SIZE,
      filter: (row) => statuses.includes(row.status),
    });
  }
  return apiClient<TDelivery[], TOffsetMeta>("/deliveries", {
    query: { page, limit: PAGE_SIZE, status: statuses.join(",") },
    signal,
    schema: z.array(deliverySchema),
  });
}

export async function dispatchDelivery(id: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("deliveries.dispatch");
    return;
  }
  await apiClient(`/deliveries/${id}/dispatch`, { method: "POST" });
}

// Completing a delivery moves money and stock, so a retry must not run twice: the key is made once
// by the caller for one submit of the form and sent again on a retry.
export async function completeDelivery(
  id: string,
  values: TCompleteDeliveryValues,
  idempotencyKey: string,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("deliveries.complete");
    return;
  }
  await apiClient(`/deliveries/${id}/complete`, {
    method: "POST",
    body: values,
    idempotencyKey,
  });
}

export async function failDelivery(
  id: string,
  values: { reason: TFailureReason; note: string },
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("deliveries.fail");
    return;
  }
  await apiClient(`/deliveries/${id}/fail`, { method: "POST", body: values });
}

export async function retryDelivery(id: string, assignedToMemberId: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("deliveries.retry");
    return;
  }
  await apiClient(`/deliveries/${id}/retry`, { method: "POST", body: { assignedToMemberId } });
}

// Bring the goods of a failed delivery back to quarantine.
export async function returnDelivery(id: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("deliveries.return");
    return;
  }
  await apiClient(`/deliveries/${id}/return`, { method: "POST" });
}

export type TOverrideValues = {
  reason: string;
  lines: { salesOrderItemId: string; quantityAccepted: number; returnReason?: string }[];
};

// A manager finishes a delivery after five wrong codes.
export async function overrideDelivery(id: string, values: TOverrideValues): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("deliveries.override");
    return;
  }
  await apiClient(`/deliveries/${id}/override`, { method: "POST", body: values });
}

// The code is shown once and never kept: the response is returned to the caller and not cached.
export async function reissueCode(id: string): Promise<string> {
  if (env.apiMocks) {
    const mock = await loadMockCommand<{ code: string }>("deliveries.reissue-code");
    return mock.data.code;
  }
  const result = await apiClient<{ code: string }>(`/deliveries/${id}/reissue-code`, {
    method: "POST",
    schema: z.object({ code: z.string() }),
  });
  return result.data.code;
}
