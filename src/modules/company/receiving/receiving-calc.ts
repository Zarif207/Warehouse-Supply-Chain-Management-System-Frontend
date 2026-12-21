import { addMoney, multiplyMoney } from "@/lib/money";
import type {
  TArrival,
  TPartDraft,
  TPartErrors,
  TReceiptSummary,
  TReceiptValues,
  TReceivingLine,
} from "./receiving.types";

export function emptyPart(itemId: string, index: number): TPartDraft {
  return { key: `${itemId}-${index}`, good: "", damaged: "", batch: "", expiry: "" };
}

export function toCount(raw: string) {
  const value = Number(raw);
  return Number.isInteger(value) && value > 0 ? value : 0;
}

// Pieces that arrived in one part: the good ones plus the damaged ones.
export function getArrived(part: TPartDraft) {
  return toCount(part.good) + toCount(part.damaged);
}

export function getLineArrived(parts: TPartDraft[]) {
  return parts.reduce((sum, part) => sum + getArrived(part), 0);
}

export function summarizeReceipt(
  arrival: TArrival,
  drafts: Record<string, TPartDraft[]>,
): TReceiptSummary {
  let good = 0;
  let damaged = 0;
  let expected = 0;
  const owed: string[] = ["0.00"];

  for (const line of arrival.lines) {
    const parts = drafts[line.purchaseOrderItemId] ?? [];
    const lineGood = parts.reduce((sum, part) => sum + toCount(part.good), 0);
    good += lineGood;
    damaged += parts.reduce((sum, part) => sum + toCount(part.damaged), 0);
    // The company pays only for good pieces; damaged pieces are never owed.
    owed.push(multiplyMoney(line.unitBuyingPrice, lineGood));
    expected += line.quantityOutstanding;
  }

  // The backend counts good and damaged pieces against the order (outstanding = ordered - good -
  // damaged), so the order stops waiting for damaged pieces too.
  return { good, damaged, stillExpected: expected - good - damaged, owed: addMoney(...owed) };
}

// Checks one line against the PRD receiving rules. "today" is the ISO date for the expiry rule.
export function validateLine(line: TReceivingLine, parts: TPartDraft[], today: string) {
  const partErrors: Record<string, TPartErrors> = {};
  let lineError = "";

  for (const part of parts) {
    const errors: TPartErrors = {};
    for (const field of ["good", "damaged"] as const) {
      const raw = part[field].trim();
      if (raw !== "" && !/^\d+$/.test(raw)) errors[field] = "Enter a whole number.";
    }
    if (getArrived(part) > 0 && line.product.tracksBatch) {
      if (!part.batch.trim()) errors.batch = "Enter the batch number.";
      if (!part.expiry) errors.expiry = "Enter the expiry date.";
      else if (toCount(part.good) > 0 && part.expiry < today) {
        errors.expiry = "Expired goods can only go to quarantine. Count them as damaged.";
      }
    }
    if (Object.keys(errors).length > 0) partErrors[part.key] = errors;
  }

  if (Object.keys(partErrors).length === 0 && getLineArrived(parts) > line.quantityOutstanding) {
    lineError = `Only ${line.quantityOutstanding} pieces are still expected.`;
  }
  return { partErrors, lineError };
}

// Lines that arrived, in the shape the backend wants. A product without a batch sends no batch.
export function buildReceiptValues(
  arrival: TArrival,
  drafts: Record<string, TPartDraft[]>,
  damageNote: string,
): TReceiptValues {
  const lines = arrival.lines.flatMap((line) =>
    (drafts[line.purchaseOrderItemId] ?? [])
      .filter((part) => getArrived(part) > 0)
      .map((part) => ({
        purchaseOrderItemId: line.purchaseOrderItemId,
        quantityGood: toCount(part.good),
        quantityDamaged: toCount(part.damaged),
        ...(line.product.tracksBatch
          ? { batchNumber: part.batch.trim(), expiryDate: part.expiry }
          : {}),
      })),
  );
  return { lines, damageNote: damageNote.trim() || null };
}
