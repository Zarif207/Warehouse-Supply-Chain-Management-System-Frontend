import { todayInDhaka } from "@/lib/formatDate";
import { daysUntil } from "@/modules/company/inventory/inventory-calc";
import type { TBatch } from "./batches.types";

// What the batch badge says. A blocked batch wins over expiry, because blocking is the manager's
// decision and an expired batch still shows as blocked after a recall.
export function getBatchLabel(
  batch: Pick<TBatch, "status" | "isExpired" | "isExpiringSoon" | "expiryDate">,
) {
  if (batch.status === "BLOCKED") return "Blocked";
  const days = batch.expiryDate ? daysUntil(batch.expiryDate.slice(0, 10), todayInDhaka()) : null;
  if (batch.isExpired || batch.status === "EXPIRED") {
    if (days === null || days >= 0) return "Expired";
    return days === -1 ? "Expired yesterday" : `Expired ${-days} days ago`;
  }
  if (!batch.isExpiringSoon) return "Can be sold";
  if (days === null || days < 0) return "Expiring soon";
  if (days === 0) return "Expires today";
  return days === 1 ? "Expires tomorrow" : `${days} days left`;
}

export function getBatchVariant(batch: Pick<TBatch, "status" | "isExpired" | "isExpiringSoon">) {
  if (batch.status === "BLOCKED" || batch.isExpired || batch.status === "EXPIRED") return "error";
  if (batch.isExpiringSoon) return "error";
  return "neutral";
}
