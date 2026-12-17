import type { TDelivery, TDeliveryStatus } from "./dispatch.types";

export const maxWrongCodes = 5;

export const deliveryStatusLabels: Record<TDeliveryStatus, string> = {
  ready: "Packed",
  out: "Out for delivery",
  delivered: "Delivered",
  partly_delivered: "Partly delivered",
  failed: "Delivery failed",
  quarantine: "Back in quarantine",
};

export const failureReasons = [
  "The shop was closed",
  "The shop refused the goods",
  "Nobody could pay",
  "The address was wrong",
];

export function isLocked(delivery: TDelivery) {
  return delivery.wrongCodes >= maxWrongCodes;
}

export function getUnitPrice(delivery: TDelivery) {
  return delivery.total / delivery.units;
}

export function getAcceptedValue(delivery: TDelivery, returnedUnits: number) {
  return Math.round(getUnitPrice(delivery) * (delivery.units - returnedUnits));
}

export function getTrackingLink(delivery: TDelivery) {
  return `https://stockflow.example/track/${delivery.trackingCode}`;
}

export function makeDeliveryCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}
