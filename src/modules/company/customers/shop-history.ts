import { todayInDhaka } from "@/lib/formatDate";
import { compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import type { TShop, TShopBill, TShopLedger, TShopPayment } from "./customers.types";

export type TShopEvent = {
  id: string;
  kind: "open" | "late" | "payment" | "taken-back" | "return" | "delivery" | "old-due" | "added";
  title: string;
  detail: string;
  // Money moved or billed, as a decimal string.
  amount?: string;
  // "2026-12-25", the day in Dhaka.
  day?: string;
  orderId?: string;
};

export function isOpenBill(bill: TShopBill) {
  return compareMoney(bill.totalAmount, bill.amountPaid) > 0;
}

// The next day money is due, from the bills that are not fully paid.
export function nextDueDay(bills: TShopBill[]) {
  return bills
    .filter(isOpenBill)
    .flatMap((bill) => (bill.dueDate ? [bill.dueDate] : []))
    .sort()[0];
}

export function dayInDhaka(moment: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date(moment));
}

const longFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});
const yearFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const sixMonths = 183 * 24 * 60 * 60 * 1000;

// "Today", "3 January", and the year only for a day far from now.
export function dayLabel(day: string) {
  const today = todayInDhaka();
  if (day === today) return "Today";
  const isFar = Math.abs(Date.parse(day) - Date.parse(today)) > sixMonths;
  return (isFar ? yearFormat : longFormat).format(new Date(day));
}

const paidBy = {
  CASH: "Paid in cash",
  BKASH: "Paid by bKash",
  NAGAD: "Paid by Nagad",
  BANK_TRANSFER: "Paid by bank transfer",
};

function toPaymentEvent(payment: TShopPayment): TShopEvent {
  const isTakenBack = payment.reversesPaymentId !== null;
  return {
    id: payment.id,
    kind: isTakenBack ? "taken-back" : "payment",
    title: isTakenBack ? "Payment taken back" : paidBy[payment.method],
    detail: `${isTakenBack ? "By" : "To"} ${payment.receivedBy.name}`,
    amount: payment.amount,
    day: payment.paidOn,
  };
}

// Open bills first, then what happened with the newest at the top.
export function shopEvents(ledger: TShopLedger): TShopEvent[] {
  const open = ledger.bills
    .filter(isOpenBill)
    .sort((a, b) => (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"))
    .map((bill): TShopEvent => {
      const left = subtractMoney(bill.totalAmount, bill.amountPaid);
      return {
        id: `open-${bill.id}`,
        kind: bill.isOverdue ? "late" : "open",
        title: `${formatMoney(left)} is still open`,
        detail: bill.isOverdue ? `For ${bill.soNumber}, late` : `For ${bill.soNumber}`,
        day: bill.dueDate ?? undefined,
        orderId: bill.id,
      };
    });

  const past = [
    ...ledger.payments.map((payment) => ({
      at: `${payment.paidOn} ${payment.createdAt}`,
      event: toPaymentEvent(payment),
    })),
    ...ledger.returns.map((giveBack) => {
      const day = dayInDhaka(giveBack.createdAt);
      const event: TShopEvent = {
        id: giveBack.id,
        kind: "return",
        title: `Goods taken back, ${giveBack.returnNumber}`,
        detail: `Credit for ${giveBack.salesOrder.soNumber}`,
        amount: giveBack.creditAmount,
        day,
        orderId: giveBack.salesOrder.id,
      };
      return { at: `${day} ${giveBack.createdAt}`, event };
    }),
    ...ledger.bills.flatMap((bill) => {
      if (!bill.deliveredAt) return [];
      const day = dayInDhaka(bill.deliveredAt);
      const event: TShopEvent = {
        id: bill.id,
        kind: "delivery",
        title: `${bill.soNumber} delivered`,
        detail: dueDetail(bill),
        amount: bill.totalAmount,
        day,
        orderId: bill.id,
      };
      return [{ at: `${day} ${bill.deliveredAt}`, event }];
    }),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .map((item) => item.event);

  if (compareMoney(ledger.openingDue, "0") <= 0) return [...open, ...past];
  const old: TShopEvent = {
    id: "old-due",
    kind: "old-due",
    title: `${formatMoney(ledger.openingDue)} owed from before`,
    detail: "From before this shop was in StockFlow",
  };
  return [...open, ...past, old];
}

function dueDetail(bill: TShopBill) {
  if (!isOpenBill(bill)) return "Paid in full";
  if (!bill.dueDate) return "Not paid yet";
  if (bill.dueDate === todayInDhaka()) return "To be paid today";
  return `To be paid by ${dayLabel(bill.dueDate)}`;
}

export function addedEvent(shop: TShop): TShopEvent {
  return {
    id: "added",
    kind: "added",
    title: `Shop added by ${shop.addedBy.name}`,
    detail:
      compareMoney(shop.creditLimit, "0") > 0
        ? `Credit limit ${formatMoney(shop.creditLimit)}`
        : "No credit limit yet",
    day: dayInDhaka(shop.createdAt),
  };
}
