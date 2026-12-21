import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import { arrivalSchema, type TArrival, type TReceiptValues } from "../receiving.types";

export async function getArrivals(signal?: AbortSignal): Promise<TArrival[]> {
  if (env.apiMocks) {
    return (await loadMockRecords<TArrival>("receiving", { limit: 100 })).data;
  }
  return (
    await apiClient<TArrival[]>("/receiving", {
      query: { limit: 100 },
      signal,
      schema: z.array(arrivalSchema),
    })
  ).data;
}

// One `Idempotency-Key` per form. A retry after a timeout sends the same key, so the server never
// books the same delivery twice.
export async function createReceipt(
  purchaseOrderId: string,
  values: TReceiptValues,
  idempotencyKey: string,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("purchase-orders.receipts.create");
    return;
  }
  await apiClient(`/purchase-orders/${purchaseOrderId}/receipts`, {
    method: "POST",
    body: values,
    idempotencyKey,
  });
}
