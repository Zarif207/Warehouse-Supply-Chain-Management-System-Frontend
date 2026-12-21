import type { TBatch } from "./batches.types";

// What the batch badge says. A blocked batch wins over expiry, because blocking is the manager's
// decision and an expired batch still shows as blocked after a recall.
export function getBatchLabel(batch: Pick<TBatch, "status" | "isExpired" | "isExpiringSoon">) {
  if (batch.status === "BLOCKED") return "Blocked";
  if (batch.isExpired || batch.status === "EXPIRED") return "Expired";
  if (batch.isExpiringSoon) return "Expiring soon";
  return "Can be sold";
}

export function getBatchVariant(batch: Pick<TBatch, "status" | "isExpired" | "isExpiringSoon">) {
  if (batch.status === "BLOCKED" || batch.isExpired || batch.status === "EXPIRED") return "error";
  if (batch.isExpiringSoon) return "primary";
  return "neutral";
}
