import type {
  TCountLine,
  TCountLineStatus,
  TCountReason,
  TCountScopeType,
  TCountStatus,
  TStockCount,
} from "./stock-counts.types";

export const countStatusLabels: Record<TCountStatus, string> = {
  OPEN: "In progress",
  SUBMITTED: "Waiting for approval",
  PARTLY_APPROVED: "Partly approved",
  APPROVED: "Approved",
  CANCELLED: "Cancelled",
};

// F14: the design says "Reject" on a line; the backend asks the counter for a new count.
export const lineStatusLabels: Record<TCountLineStatus, string> = {
  NOT_COUNTED: "Not counted",
  MATCHED: "Matched",
  NEEDS_REASON: "Needs reason",
  PENDING_APPROVAL: "Sent for approval",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  RECOUNT: "Recount asked",
};

export const reasonLabels: Record<TCountReason, string> = {
  DAMAGED: "Damaged",
  LOST: "Lost",
  FOUND: "Found",
  EXPIRED: "Expired",
  ENTRY_MISTAKE: "Entry mistake",
};

export const scopeLabels: Record<TCountScopeType, string> = {
  SHELF: "One shelf",
  RACK: "One rack",
  ZONE: "One zone",
  WAREHOUSE: "Whole warehouse",
};

export function getScopeLabel(count: TStockCount) {
  if (count.scopeType === "WAREHOUSE" || !count.scopeCode) return "Whole warehouse";
  const kind = count.scopeType === "SHELF" ? "Shelf" : count.scopeType === "RACK" ? "Rack" : "Zone";
  // A zone can already be called "Zone B".
  return count.scopeCode.startsWith(`${kind} `) ? count.scopeCode : `${kind} ${count.scopeCode}`;
}

// A line can be counted while the count is open, and again when a manager asks for a recount.
export function isLineEditable(count: TStockCount, line: TCountLine) {
  if (line.lineStatus === "APPROVED" || count.status === "CANCELLED") return false;
  return count.status === "OPEN" || line.lineStatus === "RECOUNT";
}

export function getCountSummary(count: TStockCount) {
  const lines = count.items;
  const counted = lines.filter((line) => line.lineStatus !== "NOT_COUNTED").length;
  const matched = lines.filter((line) => line.lineStatus === "MATCHED").length;
  const waiting = lines.filter((line) => line.lineStatus === "PENDING_APPROVAL").length;
  const differences = lines.filter(
    (line) => line.lineStatus !== "MATCHED" && line.lineStatus !== "NOT_COUNTED",
  ).length;
  return { total: lines.length, counted, matched, differences, waiting };
}

// The server adds a difference only for the reviewer; a blind line has none.
export function getDifferenceLabel(line: TCountLine) {
  if (line.difference === undefined || line.difference === null) return "Not counted";
  if (line.difference > 0) return `+${line.difference}`;
  return line.difference < 0 ? `−${Math.abs(line.difference)}` : "0";
}

export const stockCountsDescription =
  "Count shelves regularly. Staff count without seeing the system's figure. A difference changes stock only after a manager or the owner approves it, and nobody approves their own count except the owner.";
