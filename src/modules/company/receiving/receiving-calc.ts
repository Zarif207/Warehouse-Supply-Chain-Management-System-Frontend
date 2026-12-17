import type {
  TArrival,
  TArrivalLine,
  TLineDraft,
  TLineErrors,
  TReceiptSummary,
} from "./receiving.types";

export function emptyDraft(line: TArrivalLine): TLineDraft {
  return { good: "", damaged: "", batch: "", expiry: "", shelf: line.shelves[0] ?? "" };
}

export function toCount(raw: string) {
  const value = Number(raw);
  return Number.isInteger(value) && value > 0 ? value : 0;
}

// Pieces that arrived for one line: the good ones plus the damaged ones.
export function getArrived(draft: TLineDraft) {
  return toCount(draft.good) + toCount(draft.damaged);
}

export function summarizeReceipt(
  arrival: TArrival,
  drafts: Record<string, TLineDraft>,
): TReceiptSummary {
  let good = 0;
  let damaged = 0;
  let owed = 0;
  let expected = 0;

  for (const line of arrival.lines) {
    const draft = drafts[line.id];
    const lineGood = draft ? toCount(draft.good) : 0;
    good += lineGood;
    damaged += draft ? toCount(draft.damaged) : 0;
    // The company pays only for good pieces; damaged pieces are never owed.
    owed += lineGood * line.unitCost;
    expected += line.expected;
  }

  // Damaged pieces do not count as delivered, so the order keeps waiting for them.
  return { good, damaged, stillExpected: expected - good, owed };
}

// Checks one line against the PRD receiving rules. "today" is the ISO date for the expiry rule.
export function validateLine(line: TArrivalLine, draft: TLineDraft, today: string) {
  const errors: TLineErrors = {};
  const good = toCount(draft.good);
  const arrived = getArrived(draft);

  for (const field of ["good", "damaged"] as const) {
    const raw = draft[field].trim();
    if (raw !== "" && !/^\d+$/.test(raw)) errors[field] = "Enter a whole number.";
  }
  if (!errors.good && !errors.damaged && arrived > line.expected) {
    errors.good = `Only ${line.expected} pieces are still expected.`;
  }
  if (!errors.good && good > 0) {
    if (!draft.shelf) errors.shelf = "Choose a shelf for the good pieces.";
    if (line.tracksBatches && !draft.batch.trim()) errors.batch = "Enter the batch number.";
    if (line.tracksBatches && !draft.expiry) errors.expiry = "Enter the expiry date.";
    if (line.tracksBatches && draft.expiry && draft.expiry < today) {
      errors.expiry = "Expired goods can only go to quarantine. Count them as damaged.";
    }
  }
  return errors;
}
