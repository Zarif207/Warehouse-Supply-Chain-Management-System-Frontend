import { z } from "zod";
import { env } from "@/configs/env_config";
import { apiClient } from "@/lib/apiClient";
import { loadMock, loadMockCommand, loadMockRecords } from "@/lib/mockAdapter";
import {
  collectionGroupSchema,
  shopLedgerSchema,
  type TCollectionGroup,
  type TPaymentFormValues,
  type TShopLedger,
} from "../payments.types";

// Bills, payments and returns of one shop in a single read. A shop without any record has an empty
// ledger, so the mock answers with the shop's own due only.
export async function getShopLedger(shopId: string, signal?: AbortSignal): Promise<TShopLedger> {
  if (env.apiMocks) {
    const { data } = await loadMockRecords<TShopLedger>("shops.ledgers", { limit: 500 });
    const ledger = data.find((item) => item.shop.id === shopId);
    if (ledger) return ledger;
    return {
      shop: { id: shopId, name: "", creditLimit: "0.00", paymentTermsDays: 15 },
      due: "0.00",
      balance: "0.00",
      openingDue: "0.00",
      bills: [],
      payments: [],
      returns: [],
    };
  }
  return (
    await apiClient<TShopLedger>(`/shops/${shopId}/payments`, {
      signal,
      schema: shopLedgerSchema,
    })
  ).data;
}

// Money collected by staff and sales reps that a manager has not confirmed yet.
export async function getCollections(signal?: AbortSignal): Promise<TCollectionGroup[]> {
  if (env.apiMocks) return (await loadMock<TCollectionGroup[]>("collections")).data;
  return (
    await apiClient<TCollectionGroup[]>("/collections", {
      signal,
      schema: z.array(collectionGroupSchema),
    })
  ).data;
}

// A payment cannot be sent twice: the caller makes one key for one submit of the form.
export async function recordShopPayment(
  shopId: string,
  values: TPaymentFormValues,
  idempotencyKey: string,
): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("shops.payments.create");
    return;
  }
  await apiClient(`/shops/${shopId}/payments`, {
    method: "POST",
    body: values,
    idempotencyKey,
  });
}

export async function handInPayment(paymentId: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("shop-payments.hand-in");
    return;
  }
  await apiClient(`/shop-payments/${paymentId}/hand-in`, { method: "POST" });
}

// A payment is never edited or deleted: a mistake is fixed by a reversal with a reason.
export async function reversePayment(paymentId: string, reason: string): Promise<void> {
  if (env.apiMocks) {
    await loadMockCommand("shop-payments.reverse");
    return;
  }
  await apiClient(`/shop-payments/${paymentId}/reverse`, { method: "POST", body: { reason } });
}
