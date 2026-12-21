import type { TReorderSuggestion } from "../purchase-orders/purchase-orders.types";

// PRD "Reorder planner": order when days left <= supplier delivery days + 7 safety days, and
// suggest 30 days of sales plus the sales during delivery, minus stock and goods already ordered.
export const SAFETY_DAYS = 7;
export const TARGET_DAYS = 30;

export type TPlannerStatus = "ORDER_NOW" | "ENOUGH" | "NO_DATA";

export function getPlannerStatus(item: TReorderSuggestion): TPlannerStatus {
  if (!item.hasEnoughData) return "NO_DATA";
  return item.orderNow ? "ORDER_NOW" : "ENOUGH";
}

export const plannerStatusLabels: Record<TPlannerStatus, string> = {
  ORDER_NOW: "Order now",
  ENOUGH: "Enough stock",
  NO_DATA: "Not enough data",
};

// The days at which the planner starts to suggest an order.
export function getOrderLimit(item: TReorderSuggestion) {
  return item.leadTimeDays + SAFETY_DAYS;
}

// The steps behind the suggested quantity, shown so the manager can check the number. The backend
// sends the final quantity; the steps only explain it.
export function getQuantityWorking(item: TReorderSuggestion) {
  const targetSales = Math.round(item.averageDailySales * TARGET_DAYS);
  const deliverySales = Math.round(item.averageDailySales * item.leadTimeDays);
  const raw = Math.max(0, targetSales + deliverySales - item.available - item.onOrder);
  return { targetSales, deliverySales, raw };
}

// Rounds a typed quantity up to full cartons.
export function roundToCartons(quantity: number, cartonSize: number) {
  if (cartonSize <= 1) return quantity;
  return Math.ceil(quantity / cartonSize) * cartonSize;
}

export function plannerRowKey(item: TReorderSuggestion) {
  return `${item.product.id}-${item.warehouse.id}`;
}
