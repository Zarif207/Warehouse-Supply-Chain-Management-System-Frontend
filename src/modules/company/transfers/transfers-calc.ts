import { addMoney, multiplyMoney } from "@/lib/money";
import type { TReceiveDraft, TTransfer, TTransferItem, TTransferStatus } from "./transfers.types";

export const transferStatusLabels: Record<TTransferStatus, string> = {
  DRAFT: "Draft",
  IN_TRANSIT: "In transit",
  RECEIVED: "Received",
  RECEIVED_WITH_DIFFERENCE: "Received with a difference",
  CANCELLED: "Cancelled",
};

export function isDone(transfer: TTransfer) {
  return transfer.status === "RECEIVED" || transfer.status === "RECEIVED_WITH_DIFFERENCE";
}

export function getSentTotal(transfer: TTransfer) {
  return transfer.items.reduce((sum, item) => sum + item.quantitySent, 0);
}

export function getGoodTotal(transfer: TTransfer) {
  return transfer.items.reduce((sum, item) => sum + (item.quantityReceivedGood ?? 0), 0);
}

// Damaged and missing pieces together: the difference both managers see.
export function getDifferencePieces(transfer: TTransfer) {
  return transfer.items.reduce(
    (sum, item) => sum + (item.quantityReceivedDamaged ?? 0) + (item.quantityMissing ?? 0),
    0,
  );
}

// The value of the pieces that did not arrive as good stock, at their cost. The server also sends
// it as `differenceValue`; this one is for a draft form that has no server total yet.
export function getPiecesValue(items: TTransferItem[], pieces: (item: TTransferItem) => number) {
  return items.reduce(
    (sum, item) => addMoney(sum, multiplyMoney(item.unitCost, pieces(item))),
    "0",
  );
}

export function getItemsLabel(transfer: TTransfer) {
  return transfer.items.map((item) => item.product.name).join(", ");
}

export function toCount(raw: string) {
  const value = Number(raw);
  return raw.trim() !== "" && Number.isInteger(value) && value >= 0 ? value : -1;
}

export function emptyReceiveDraft(item: TTransferItem): TReceiveDraft {
  return { good: String(item.quantitySent), damaged: "0" };
}

// Pieces that are neither good nor damaged are missing. The server works it out the same way.
export function getMissing(item: TTransferItem, draft: TReceiveDraft) {
  return item.quantitySent - Math.max(toCount(draft.good), 0) - Math.max(toCount(draft.damaged), 0);
}

export function checkReceiveDraft(item: TTransferItem, draft: TReceiveDraft) {
  const good = toCount(draft.good);
  const damaged = toCount(draft.damaged);
  if (good < 0 || damaged < 0) return "Enter whole numbers, 0 or more.";
  if (good + damaged > item.quantitySent) {
    return `Good and damaged cannot be more than the ${item.quantitySent} sent. They add up to ${good + damaged}.`;
  }
  return "";
}
