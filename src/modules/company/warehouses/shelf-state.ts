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

// The short words and the solid cells of the warehouse page (drawing 6.3).
export const shelfStateShortLabels: Record<TShelfState, string> = {
  EMPTY: "Empty",
  IN_USE: "In use",
  EXPIRING: "Expires soon",
  BLOCKED: "Blocked",
};

export const shelfCellStyles: Record<TShelfState, string> = {
  EMPTY: "border-hairline bg-canvas text-muted",
  IN_USE: "border-ink bg-ink text-on-primary",
  EXPIRING: "border-amber bg-amber text-ink",
  BLOCKED: "border-error-strong bg-error-strong text-on-primary",
};
