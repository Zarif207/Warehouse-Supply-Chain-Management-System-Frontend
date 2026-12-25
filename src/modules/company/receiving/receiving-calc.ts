import type { TStatusTone } from "@/components/status/StatusPill";
import { addDays, formatDayMonth } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, multiplyMoney } from "@/lib/money";
import { formatLate } from "@/modules/company/purchase-orders/purchase-order-status";
import type {
  TArrival,
  TCountDraft,
  TCountPart,
  TReceiptValues,
  TReceivingLine,
} from "./receiving.types";

// Above this many pieces the damaged ones are typed, not tapped.
export const MAX_SQUARES = 120;

export function newPart(itemId: string, index: number): TCountPart {
  return {
    key: `${itemId}-${index}`,
    itemId,
    cartons: "",
    pieces: "",
    unit: "pieces",
    batch: "",
    expiry: "",
    marks: [],
    damagedTyped: "",
  };
}

// A saved count is matched to the order as it is now: lines that are done are dropped, lines that
// are new get an empty part.
export function startDraft(arrival: TArrival, saved: TCountDraft | null): TCountDraft {
  const parts = arrival.lines.flatMap((line) => {
    const kept = saved?.parts.filter((part) => part.itemId === line.purchaseOrderItemId) ?? [];
    return kept.length > 0 ? kept : [newPart(line.purchaseOrderItemId, 1)];
  });
  return { parts, damageNote: saved?.damageNote ?? "", sent: saved?.sent ?? null };
}

export function toCount(raw: string) {
  const value = Number(raw);
  return Number.isInteger(value) && value > 0 ? value : 0;
}

export function getArrived(part: TCountPart, line: TReceivingLine) {
  return toCount(part.cartons) * line.product.cartonSize + toCount(part.pieces);
}

export function isExpiredBatch(part: TCountPart, line: TReceivingLine, today: string) {
  return line.product.tracksBatch && part.expiry !== "" && part.expiry < today;
}

// An expired batch can only go to quarantine, so all of it counts as damaged.
export function getDamaged(part: TCountPart, line: TReceivingLine, today: string) {
  const arrived = getArrived(part, line);
  if (isExpiredBatch(part, line, today)) return arrived;
  if (arrived > MAX_SQUARES) return Math.min(toCount(part.damagedTyped), arrived);
  return part.marks.filter((position) => position < arrived).length;
}

export function getLineTotals(parts: TCountPart[], line: TReceivingLine, today: string) {
  let arrived = 0;
  let damaged = 0;
  for (const part of parts) {
    if (part.itemId !== line.purchaseOrderItemId) continue;
    arrived += getArrived(part, line);
    damaged += getDamaged(part, line, today);
  }
  return { arrived, damaged, good: arrived - damaged };
}

export function getTotals(arrival: TArrival, parts: TCountPart[], today: string) {
  return arrival.lines.reduce(
    (sum, line) => {
      const totals = getLineTotals(parts, line, today);
      return {
        arrived: sum.arrived + totals.arrived,
        good: sum.good + totals.good,
        damaged: sum.damaged + totals.damaged,
      };
    },
    { arrived: 0, good: 0, damaged: 0 },
  );
}

// The line under the big number: how the count compares with what the order still expects.
export function compareWithOrder(arrived: number, line: TReceivingLine, isPartly: boolean) {
  const difference = arrived - line.quantityOutstanding;
  const order = isPartly ? "still expected" : "the order";
  if (difference === 0) return { isSame: true, text: `Same as ${order}` };
  const pieces = formatCount(Math.abs(difference));
  const word = difference < 0 ? "fewer" : "more";
  return {
    isSame: false,
    text: `${pieces} ${word} than ${isPartly ? "is still expected" : "the order"}`,
  };
}

export type TProblem = { partKey: string; field: "batch" | "expiry" | "count"; message: string };

// The first thing that stops the save, with the part to go back to.
export function findProblem(
  arrival: TArrival,
  parts: TCountPart[],
  today: string,
): TProblem | null {
  for (const line of arrival.lines) {
    const own = parts.filter((part) => part.itemId === line.purchaseOrderItemId);
    const batches = new Set<string>();
    for (const part of own) {
      if (!line.product.tracksBatch || getArrived(part, line) === 0) continue;
      const batch = part.batch.trim();
      const fail = (field: TProblem["field"], message: string) => ({
        partKey: part.key,
        field,
        message,
      });
      if (!batch) return fail("batch", "Type the batch number on the carton.");
      if (!part.expiry) return fail("expiry", "Choose the expiry date.");
      if (batches.has(batch.toLowerCase())) {
        return fail("batch", "This batch is already counted for this product.");
      }
      batches.add(batch.toLowerCase());
    }
    const { good } = getLineTotals(parts, line, today);
    if (good > line.quantityOutstanding) {
      return {
        partKey: own.at(-1)?.key ?? "",
        field: "count",
        message: `More than is still expected. Only ${formatCount(line.quantityOutstanding)} good pieces of ${line.product.name} can be received.`,
      };
    }
  }
  if (getTotals(arrival, parts, today).arrived === 0) {
    return { partKey: parts[0]?.key ?? "", field: "count", message: "Count at least one piece." };
  }
  return null;
}

// Parts that arrived, in the shape the backend wants. A product without a batch sends no batch.
export function buildReceiptValues(
  arrival: TArrival,
  draft: TCountDraft,
  today: string,
): TReceiptValues {
  const lines = arrival.lines.flatMap((line) =>
    draft.parts
      .filter((part) => part.itemId === line.purchaseOrderItemId && getArrived(part, line) > 0)
      .map((part) => {
        const damaged = getDamaged(part, line, today);
        return {
          purchaseOrderItemId: line.purchaseOrderItemId,
          quantityGood: getArrived(part, line) - damaged,
          quantityDamaged: damaged,
          ...(line.product.tracksBatch
            ? { batchNumber: part.batch.trim(), expiryDate: part.expiry }
            : {}),
        };
      }),
  );
  const hasDamaged = lines.some((line) => line.quantityDamaged > 0);
  return { lines, damageNote: hasDamaged ? draft.damageNote.trim() || null : null };
}

// What the good pieces add to the supplier's balance; null when prices are hidden from this person.
export function getOwed(arrival: TArrival, parts: TCountPart[], today: string) {
  const amounts: string[] = ["0.00"];
  for (const line of arrival.lines) {
    if (line.unitBuyingPrice === null) return null;
    amounts.push(multiplyMoney(line.unitBuyingPrice, getLineTotals(parts, line, today).good));
  }
  return addMoney(...amounts);
}

export function getArrivalPieces(arrival: TArrival) {
  return arrival.lines.reduce((sum, line) => sum + line.quantityOutstanding, 0);
}

export function getCartons(pieces: number, cartonSize: number) {
  if (cartonSize <= 1) return { cartons: 0, loose: pieces };
  return { cartons: Math.floor(pieces / cartonSize), loose: pieces % cartonSize };
}

export function getArrivalDay(
  arrival: TArrival,
  today: string,
): { tone: TStatusTone; label: string; sentence: string } | null {
  if (arrival.lateDays > 0) {
    const late = formatLate(arrival.lateDays);
    return { tone: "problem", label: late, sentence: late };
  }
  const promised = arrival.promisedDeliveryDate?.slice(0, 10);
  if (!promised) return null;
  if (promised === today) return { tone: "done", label: "Today", sentence: "expected today" };
  if (promised === addDays(today, 1)) {
    return { tone: "neutral", label: "Tomorrow", sentence: "expected tomorrow" };
  }
  const day = formatDayMonth(promised);
  return { tone: "neutral", label: day, sentence: `expected ${day}` };
}

export function countWord(count: number, word: string) {
  return `${formatCount(count)} ${word}${count === 1 ? "" : "s"}`;
}
