import type { TReceiveDraft, TTransfer, TTransferLine, TTransferStatus } from "./transfers.types";

export const transferStatusLabels: Record<TTransferStatus, string> = {
  draft: "Draft",
  in_transit: "In transit",
  received: "Received",
  received_with_difference: "Received with a difference",
  cancelled: "Cancelled",
};

export function getSentTotal(transfer: TTransfer) {
  return transfer.lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function getGoodTotal(transfer: TTransfer) {
  return transfer.lines.reduce((sum, line) => sum + line.good, 0);
}

// Damaged and missing pieces together: the difference both managers see.
export function getDifferencePieces(transfer: TTransfer) {
  return transfer.lines.reduce((sum, line) => sum + line.damaged + line.missing, 0);
}

export function getDifferenceValue(transfer: TTransfer) {
  return transfer.lines.reduce(
    (sum, line) => sum + (line.damaged + line.missing) * line.unitCost,
    0,
  );
}

export function getItemsLabel(transfer: TTransfer) {
  return transfer.lines.map((line) => line.productName).join(", ");
}

export function toCount(raw: string) {
  const value = Number(raw);
  return Number.isInteger(value) && value >= 0 ? value : -1;
}

export function emptyReceiveDraft(line: TTransferLine, shelves: string[]): TReceiveDraft {
  return { good: String(line.quantity), damaged: "0", missing: "0", shelf: shelves[0] ?? "" };
}

// The three counts must add up to what left the first warehouse. Good pieces need a shelf.
export function checkReceiveDraft(line: TTransferLine, draft: TReceiveDraft) {
  const good = toCount(draft.good);
  const damaged = toCount(draft.damaged);
  const missing = toCount(draft.missing);
  if (good < 0 || damaged < 0 || missing < 0) return "Enter whole numbers, 0 or more.";
  if (good + damaged + missing !== line.quantity) {
    return `Good, damaged and missing must add up to ${line.quantity}. They add up to ${good + damaged + missing}.`;
  }
  if (good > 0 && !draft.shelf) return "Choose a shelf for the good pieces.";
  return "";
}
