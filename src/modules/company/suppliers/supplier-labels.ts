import type { TStatusTone } from "@/components/status/StatusPill";
import type { TSupplier } from "./suppliers.types";

// How the company reaches a supplier today, as a pill.
export const portalPills: Record<TSupplier["portalStatus"], { tone: TStatusTone; label: string }> =
  {
    ACTIVE: { tone: "done", label: "Uses the portal" },
    INVITED: { tone: "progress", label: "Invited" },
    NONE: { tone: "neutral", label: "By phone" },
  };

export function callHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
