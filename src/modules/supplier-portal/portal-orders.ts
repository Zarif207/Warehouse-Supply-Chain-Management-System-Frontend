import type { TStatusTone } from "@/components/status/StatusPill";
import { formatDayMonth } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, multiplyMoney } from "@/lib/money";
import type { TPortalOrder } from "./portal.types";

// ISO date to "16 Dec", or "no date".
export function formatOrderDate(iso: string | null) {
  return iso ? formatDayMonth(iso.slice(0, 10)) : "no date";
}

const longDay = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "Asia/Dhaka",
});

const dayName = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" });

// "Saturday"
export function formatDayName(iso: string) {
  return dayName.format(new Date(iso));
}

// "19 December"
export function formatLongDay(iso: string) {
  return longDay.format(new Date(iso));
}

export function piecesOf(order: TPortalOrder) {
  return order.items.reduce((sum, line) => sum + line.quantityOrdered, 0);
}

export function goodOf(order: TPortalOrder) {
  return order.items.reduce((sum, line) => sum + line.quantityGood, 0);
}

export function damagedOf(order: TPortalOrder) {
  return order.items.reduce((sum, line) => sum + line.quantityDamaged, 0);
}

export function outstandingOf(order: TPortalOrder) {
  return order.items.reduce((sum, line) => sum + line.quantityOutstanding, 0);
}

// What is still to come, named when it is one product: "6 Mango juice 250 ml" or "40 pieces".
export function openGoods(order: TPortalOrder) {
  const open = order.items.filter((line) => line.quantityOutstanding > 0);
  const name = open.length === 1 ? open[0].product.name : "pieces";
  return `${formatCount(outstandingOf(order))} ${name}`;
}

// The company owes only for the good pieces it took.
export function goodValueOf(order: TPortalOrder) {
  return addMoney(
    "0.00",
    ...order.items.map((line) => multiplyMoney(line.unitBuyingPrice, line.quantityGood)),
  );
}

// The order's status in the supplier's own words.
export function portalPill(order: TPortalOrder): { tone: TStatusTone; label: string } {
  if (order.status === "APPROVED") return { tone: "moving", label: "Needs your answer" };
  if (order.status === "ACCEPTED") return { tone: "progress", label: "You said yes" };
  if (order.status === "PARTLY_RECEIVED") {
    const label = `${formatCount(goodOf(order))} of ${formatCount(piecesOf(order))} taken`;
    return { tone: "waiting", label };
  }
  if (order.status === "RECEIVED") return { tone: "done", label: "All arrived" };
  if (order.status === "DECLINED") return { tone: "neutral", label: "You said no" };
  return { tone: "neutral", label: order.status === "CLOSED" ? "Closed" : "Cancelled" };
}

// The line under the amount: the day that matters for this order now.
export function portalDayText(order: TPortalOrder, today: string) {
  const { status, requestedDeliveryDate, promisedDeliveryDate, receipts, sentAt } = order;
  if (status === "APPROVED") {
    return requestedDeliveryDate
      ? `Wanted ${formatLongDay(requestedDeliveryDate)}`
      : "No day asked";
  }
  if (status === "ACCEPTED" || status === "PARTLY_RECEIVED") {
    if (!promisedDeliveryDate) return "No day promised";
    if (promisedDeliveryDate === today) return "Bring today";
    const day = formatLongDay(promisedDeliveryDate);
    return promisedDeliveryDate < today ? `Was due ${day}` : `Bring on ${day}`;
  }
  const arrived = receipts.at(-1)?.receivedAt;
  if (arrived) return `Came ${formatLongDay(arrived)}`;
  return sentAt ? formatLongDay(sentAt) : "";
}
