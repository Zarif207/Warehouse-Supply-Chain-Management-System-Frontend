import type { TShelfState } from "./warehouses.types";

// The four states of the PRD map. The label is printed in every tile, so colour is never the only
// signal.
export const shelfStateLabels: Record<TShelfState, string> = {
  EMPTY: "Empty",
  IN_USE: "In use",
  EXPIRING: "Expiring soon",
  BLOCKED: "Blocked or expired",
};

export const shelfStateStyles: Record<TShelfState, string> = {
  EMPTY: "border-hairline bg-canvas text-muted",
  IN_USE: "border-transparent bg-surface-strong text-ink",
  EXPIRING: "border-transparent bg-primary text-on-primary",
  BLOCKED: "border-transparent bg-error-soft text-error-strong",
};
