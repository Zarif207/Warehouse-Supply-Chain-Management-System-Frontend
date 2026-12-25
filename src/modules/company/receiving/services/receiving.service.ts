import { z } from "zod";
import { apiClient } from "@/lib/apiClient";
import {
  receiptSchema,
  type TReceipt,
} from "@/modules/company/purchase-orders/purchase-orders.types";
import { arrivalSchema, type TArrival, type TReceiptValues } from "../receiving.types";

export async function getArrivals(search: string, signal?: AbortSignal): Promise<TArrival[]> {
  return (
    await apiClient<TArrival[]>("/receiving", {
      query: {
        limit: 100,
        sortBy: "promisedDeliveryDate",
        sortOrder: "asc",
        search: search || undefined,
      },
      signal,
      schema: z.array(arrivalSchema),
    })
  ).data;
}

// A retry after a timeout sends the same `Idempotency-Key`, so the server never books the same
// delivery twice.
export async function createReceipt(
  purchaseOrderId: string,
  values: TReceiptValues,
  idempotencyKey: string,
): Promise<TReceipt> {
  return (
    await apiClient<TReceipt>(`/purchase-orders/${purchaseOrderId}/receipts`, {
      method: "POST",
      body: values,
      idempotencyKey,
      schema: receiptSchema,
    })
  ).data;
}
