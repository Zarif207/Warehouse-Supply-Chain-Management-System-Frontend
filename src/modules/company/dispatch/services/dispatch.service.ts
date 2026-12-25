import { apiClient } from "@/lib/apiClient";
import {
  deliveryOrderSchema,
  deliveryPersonSchema,
  deliverySchema,
  dispatchOrderSchema,
  type TCompleteInput,
  type TDelivery,
  type TDeliveryOrder,
  type TDeliveryPerson,
  type TDispatchOrder,
  type TFailInput,
} from "../dispatch.types";

// The largest page the backend gives.
const PAGE_SIZE = 100;

export async function getDeliveries(status: string, signal?: AbortSignal): Promise<TDelivery[]> {
  const deliveries: TDelivery[] = [];
  for (let page = 1; ; page += 1) {
    const { data } = await apiClient<TDelivery[]>("/deliveries", {
      query: { status, page, limit: PAGE_SIZE },
      signal,
      schema: deliverySchema.array(),
    });
    deliveries.push(...data);
    if (data.length < PAGE_SIZE) return deliveries;
  }
}

// There is no `GET /deliveries/{id}`: the open ones are searched first, then the finished ones.
export async function findDelivery(
  deliveryId: string,
  signal?: AbortSignal,
): Promise<TDelivery | null> {
  for (const status of ["ASSIGNED,OUT,FAILED", "DELIVERED,PARTLY_DELIVERED"]) {
    const found = (await getDeliveries(status, signal)).find((item) => item.id === deliveryId);
    if (found) return found;
  }
  return null;
}

export async function getDispatchOrders(
  status: "PICKING" | "PACKED",
  signal?: AbortSignal,
): Promise<TDispatchOrder[]> {
  const { data } = await apiClient<TDispatchOrder[]>("/sales-orders", {
    query: { status, limit: PAGE_SIZE },
    signal,
    schema: dispatchOrderSchema.array(),
  });
  return data;
}

export async function getDeliveryOrder(
  salesOrderId: string,
  signal?: AbortSignal,
): Promise<TDeliveryOrder> {
  const { data } = await apiClient(`/sales-orders/${salesOrderId}`, {
    signal,
    schema: deliveryOrderSchema,
  });
  return data;
}

export async function getDeliveryPeople(signal?: AbortSignal): Promise<TDeliveryPerson[]> {
  const { data } = await apiClient<TDeliveryPerson[]>("/members", {
    query: { status: "ACTIVE", role: "STAFF", limit: PAGE_SIZE },
    signal,
    schema: deliveryPersonSchema.array(),
  });
  return data;
}

export async function assignDelivery(input: {
  salesOrderId: string;
  memberId: string;
}): Promise<void> {
  await apiClient(`/sales-orders/${input.salesOrderId}/deliveries`, {
    method: "POST",
    body: { assignedToMemberId: input.memberId },
  });
}

export async function retryDelivery(input: {
  deliveryId: string;
  memberId: string;
}): Promise<void> {
  await apiClient(`/deliveries/${input.deliveryId}/retry`, {
    method: "POST",
    body: { assignedToMemberId: input.memberId },
  });
}

export async function sendOutDelivery(deliveryId: string): Promise<void> {
  await apiClient(`/deliveries/${deliveryId}/dispatch`, { method: "POST" });
}

export async function completeDelivery(input: TCompleteInput): Promise<void> {
  const { deliveryId, payment, idempotencyKey } = input;
  await apiClient(`/deliveries/${deliveryId}/complete`, {
    method: "POST",
    body: { payment },
    idempotencyKey,
  });
}

export async function failDelivery(input: TFailInput): Promise<void> {
  const { deliveryId, ...body } = input;
  await apiClient(`/deliveries/${deliveryId}/fail`, { method: "POST", body });
}
