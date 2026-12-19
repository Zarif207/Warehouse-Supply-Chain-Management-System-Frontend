import { getOrderOwed } from "@/modules/company/purchase-orders/purchase-order-status";
import type { TPortalDebitNote, TPortalOrder } from "./portal.types";

// The supplier must answer an approved order. Nothing else needs an answer.
export function needsAnswer(order: TPortalOrder) {
  return order.status === "approved";
}

// Goods are expected and the supplier can still move the date.
export function canChangeDate(order: TPortalOrder) {
  return order.status === "accepted" || order.status === "partly_received";
}

// BDT the company owes for this order: good pieces x price. Debit notes are taken off per company.
export function getOrderDue(order: TPortalOrder) {
  return Math.max(getOrderOwed(order) - order.paid, 0);
}

export type TCompanyBalance = {
  companyName: string;
  // Good pieces x price.
  goodValue: number;
  debitNotes: number;
  paid: number;
  due: number;
};

// PRD: amount to pay = good pieces x buying price - debit notes - payments already made.
export function getCompanyBalances(
  orders: TPortalOrder[],
  debitNotes: TPortalDebitNote[],
  companies: string[],
): TCompanyBalance[] {
  return companies.map((companyName) => {
    const own = orders.filter((order) => order.companyName === companyName);
    const goodValue = own.reduce((sum, order) => sum + getOrderOwed(order), 0);
    const notes = debitNotes
      .filter((note) => note.companyName === companyName)
      .reduce((sum, note) => sum + note.amount, 0);
    const paid = own.reduce((sum, order) => sum + order.paid, 0);
    return {
      companyName,
      goodValue,
      debitNotes: notes,
      paid,
      due: Math.max(goodValue - notes - paid, 0),
    };
  });
}
