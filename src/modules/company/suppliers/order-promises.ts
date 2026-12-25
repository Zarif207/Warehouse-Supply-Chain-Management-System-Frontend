import type {
  TPurchaseOrderDetail,
  TPurchaseOrderRow,
} from "@/modules/company/purchase-orders/purchase-orders.types";

// One order on the time line: when it was sent, how far it got and the day it was wanted.
export type TOrderPromise = {
  id: string;
  poNumber: string;
  totalAmount: string;
  kind: "arrived" | "promised" | "silent" | "declined";
  // Whole days since 1970, in the reader's time zone.
  startDay: number;
  endDay: number;
  wantedDay: number | null;
  note: string;
};

export const ordersDrawn = 4;

// Only an order that left the company is a question of keeping a promise.
export function sentOrders(orders: TPurchaseOrderRow[]) {
  return orders.filter((order) => order.sentAt !== null && order.status !== "CANCELLED");
}

export function dayOfMoment(moment: string | Date) {
  const date = new Date(moment);
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
}

// A date without a time, such as "2026-12-28".
export function dayOfDate(date: string) {
  return Math.floor(Date.parse(date) / 86_400_000);
}

export function dateOfDay(day: number) {
  return new Date(day * 86_400_000).toISOString().slice(0, 10);
}

export function toPromise(order: TPurchaseOrderDetail, today: number): TOrderPromise {
  const startDay = dayOfMoment(order.sentAt ?? order.createdAt);
  const wanted = order.requestedDeliveryDate;
  const base = {
    id: order.id,
    poNumber: order.poNumber,
    totalAmount: order.totalAmount,
    startDay,
    wantedDay: wanted ? dayOfDate(wanted) : null,
  };

  if (order.status === "DECLINED") {
    return {
      ...base,
      kind: "declined",
      endDay: order.respondedAt ? dayOfMoment(order.respondedAt) : startDay,
      note: order.declineReason ? `Declined: ${order.declineReason}` : "Declined",
    };
  }

  const lastReceipt = order.receipts
    .map((receipt) => receipt.receivedAt)
    .sort()
    .at(-1);
  if (lastReceipt) {
    const came = order.items.reduce(
      (sum, item) => sum + item.quantityGood + item.quantityDamaged,
      0,
    );
    const endDay = dayOfMoment(lastReceipt);
    const after = endDay - startDay;
    const when = after <= 0 ? "came the same day" : `came after ${days(after)}`;
    const count =
      came < order.piecesOrdered
        ? `${came} of ${order.piecesOrdered} pieces`
        : `${came} ${came === 1 ? "piece" : "pieces"}`;
    return { ...base, kind: "arrived", endDay, note: `${count}, ${when}` };
  }

  if (order.status === "APPROVED") {
    const silent = today - startDay;
    return {
      ...base,
      kind: "silent",
      endDay: today,
      note: silent <= 0 ? "No answer yet" : `No answer for ${days(silent)}`,
    };
  }

  const promised = order.promisedDeliveryDate ?? order.requestedDeliveryDate;
  const due = promised ? dayOfDate(promised) - today : null;
  const when =
    due === null
      ? "no day promised"
      : due === 0
        ? "comes today"
        : due > 0
          ? `comes in ${days(due)}`
          : `${days(-due)} late`;
  return {
    ...base,
    kind: "promised",
    endDay: today,
    note: `${order.piecesOrdered} ${order.piecesOrdered === 1 ? "piece" : "pieces"}, ${when}`,
  };
}

function days(count: number) {
  return count === 1 ? "1 day" : `${count} days`;
}
