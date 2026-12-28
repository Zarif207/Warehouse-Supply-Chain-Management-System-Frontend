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
  IN_USE: "border-hairline bg-success-soft text-success",
  EXPIRING: "border-hairline bg-warning-soft text-warning",
  BLOCKED: "border-transparent bg-error-soft text-error-strong",
};

// "How full": four steps of pink by the share of the fullest shelf. Capacity is not in the API, so
// only the pieces count.
export const heatStyles = [
  "border-hairline bg-primary-soft text-primary-text",
  "border-transparent bg-primary-disabled text-ink",
  "border-transparent bg-primary text-on-primary",
  "border-transparent bg-primary-text text-on-primary",
];

export function getHeatStyle(pieces: number, most: number) {
  if (pieces <= 0) return "border-dashed border-hairline bg-canvas text-muted";
  return heatStyles[Math.ceil((pieces / most) * heatStyles.length) - 1];
}

// The short words and the solid cells of the warehouse page (drawing 6.3).
export const shelfStateShortLabels: Record<TShelfState, string> = {
  EMPTY: "Empty",
  IN_USE: "In use",
  EXPIRING: "Expires soon",
  BLOCKED: "Blocked",
};

export const shelfCellStyles: Record<TShelfState, string> = {
  EMPTY: "border-hairline bg-canvas text-muted",
  IN_USE: "border-hairline bg-success-soft text-success",
  EXPIRING: "border-hairline bg-warning-soft text-warning",
  BLOCKED: "border-hairline bg-error-soft text-error-strong",
};
