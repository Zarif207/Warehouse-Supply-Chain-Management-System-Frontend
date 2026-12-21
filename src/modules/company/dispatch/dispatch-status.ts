import type { TDelivery, TDeliveryStatus } from "./dispatch.types";

export const maxWrongCodes = 5;

// PRD names for the delivery stage (F17). A failed delivery that went back to quarantine is a FAILED
// delivery with `failureOutcome: RETURNED_TO_QUARANTINE`.
export const deliveryStatusLabels: Record<TDeliveryStatus, string> = {
  ASSIGNED: "Packed",
  OUT: "Out for delivery",
  DELIVERED: "Delivered",
  PARTLY_DELIVERED: "Partly delivered",
  FAILED: "Delivery failed",
};

export const failureReasonLabels = {
  SHOP_CLOSED: "The shop was closed",
  NOBODY_TO_RECEIVE: "Nobody could receive the goods",
  REFUSED: "The shop refused the goods",
  OTHER: "Another reason",
} as const;

export const returnReasonLabels = {
  DAMAGED: "Damaged",
  WRONG_PRODUCT: "Wrong product",
  EXPIRED: "Expired",
  NOT_ORDERED: "Not ordered",
  OTHER: "Another reason",
} as const;

export const paymentMethodOptions = [
  { value: "CASH", label: "Cash" },
  { value: "BKASH", label: "bKash" },
  { value: "NAGAD", label: "Nagad" },
  { value: "BANK_TRANSFER", label: "Bank transfer" },
] as const;

export type TDispatchTab = "ready" | "out" | "done";

// Which tab a delivery belongs to. A failed delivery that will be retried is still "packed".
export function getDeliveryTab(delivery: TDelivery): TDispatchTab {
  if (delivery.status === "ASSIGNED") return "ready";
  if (delivery.status === "OUT") return "out";
  if (delivery.status === "FAILED" && delivery.failureOutcome === "RETRY") return "ready";
  return "done";
}

export function isLocked(delivery: TDelivery) {
  return delivery.codeTriesLeft <= 0;
}

export function getTrackingLink(delivery: TDelivery) {
  return `${window.location.origin}/track/${delivery.trackingToken}`;
}
