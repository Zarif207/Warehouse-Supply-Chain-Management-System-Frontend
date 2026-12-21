import type { TPortalOrder } from "./portal.types";

// The supplier must answer an approved order. Nothing else needs an answer.
export function needsAnswer(order: Pick<TPortalOrder, "status">) {
  return order.status === "APPROVED";
}

// Goods are expected and the supplier can still move the date.
export function canChangeDate(order: Pick<TPortalOrder, "status">) {
  return order.status === "ACCEPTED" || order.status === "PARTLY_RECEIVED";
}

// The promised date once the supplier gave one, otherwise the date the company asked for.
export function getExpectedDate(order: TPortalOrder) {
  return order.promisedDeliveryDate ?? order.requestedDeliveryDate;
}

// ISO date to "16 Dec". Fixed to UTC so the server and the browser print the same text.
export function formatOrderDate(iso: string | null) {
  if (!iso) return "no date";
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

// Today in Dhaka as yyyy-mm-dd, the earliest date a supplier can promise.
export function todayInDhaka() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
}
