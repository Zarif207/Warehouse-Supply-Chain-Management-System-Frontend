import type { TStatusTone } from "@/components/status/StatusPill";
import { formatDayMonth } from "@/lib/formatDate";
import { compareMoney, subtractMoney } from "@/lib/money";
import type { TOrderMoney, TPaymentMethod, TShopBill, TShopPayment } from "./invoices.types";

export const methodLabels: Record<TPaymentMethod, string> = {
  CASH: "Cash",
  BKASH: "bKash",
  NAGAD: "Nagad",
  BANK_TRANSFER: "Bank transfer",
};

// "Paid in cash", "Paid by bKash".
export function paidHow(method: TPaymentMethod) {
  if (method === "CASH") return "Paid in cash";
  return `Paid by ${method === "BANK_TRANSFER" ? "bank transfer" : methodLabels[method]}`;
}

export function openAmount(total: string, paid: string) {
  return compareMoney(total, paid) === 1 ? subtractMoney(total, paid) : "0.00";
}

export function billOpen(bill: TShopBill) {
  return openAmount(bill.totalAmount, bill.amountPaid);
}

export function isPositive(amount: string) {
  return compareMoney(amount, "0.00") === 1;
}

// The part of each payment that went to one order, oldest first.
export function paymentsForOrder(payments: TShopPayment[], orderId: string) {
  return payments
    .flatMap((payment) => {
      const part = payment.allocations.find((item) => item.salesOrder.id === orderId);
      return part ? [{ payment, amount: part.amount }] : [];
    })
    .sort((a, b) => a.payment.createdAt.localeCompare(b.payment.createdAt));
}

// An order with no money to collect.
export function isClosedOrder(status: string) {
  return status === "CANCELLED" || status === "RETURNED" || status === "DELIVERY_FAILED";
}

// Money is owed from the delivery on.
export function isDelivered(status: string) {
  return status === "DELIVERED" || status === "PARTLY_DELIVERED";
}

// Where the money of an order stands today, as a pill.
export function moneyState(order: TOrderMoney): { tone: TStatusTone; label: string } {
  if (order.status === "CANCELLED") return { tone: "neutral", label: "Cancelled" };
  if (order.status === "RETURNED") return { tone: "neutral", label: "Returned" };
  if (order.status === "DELIVERY_FAILED") return { tone: "problem", label: "Delivery failed" };
  if (order.paymentStatus === "PAID") return { tone: "done", label: "Paid" };
  if (order.status === "OUT_FOR_DELIVERY") return { tone: "moving", label: "On the way" };
  if (!isDelivered(order.status)) return { tone: "neutral", label: "Not delivered" };
  if (order.isOverdue) return { tone: "problem", label: "Late" };
  if (order.paymentStatus === "PARTLY_PAID") return { tone: "waiting", label: "Partly paid" };
  return { tone: "waiting", label: "To pay" };
}

// The Dhaka calendar day of a moment, such as "2026-12-19".
export function dhakaDay(isoMoment: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date(isoMoment));
}

export function daysBetween(fromDay: string, toDay: string) {
  return Math.round((Date.parse(toDay) - Date.parse(fromDay)) / 86_400_000);
}

export function plural(count: number, word: string) {
  return count === 1 ? `1 ${word}` : `${count} ${word}s`;
}

// Under an open bill: how late it is, or the day to pay.
export function payByLine(bill: TShopBill, today: string) {
  if (!bill.dueDate) return { text: "Pay day set at delivery", isLate: false };
  if (bill.isOverdue) {
    const days = Math.max(1, daysBetween(bill.dueDate.slice(0, 10), today));
    return { text: `${plural(days, "day")} late`, isLate: true };
  }
  return { text: `Pay by ${formatDayMonth(bill.dueDate)}`, isLate: false };
}
