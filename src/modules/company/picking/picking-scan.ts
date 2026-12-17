import type { TPackLine, TPackOrder, TPickItem } from "./picking.types";

function normalize(raw: string) {
  return raw.trim().toUpperCase();
}

export function matchesShelf(item: TPickItem, raw: string) {
  return normalize(raw) === item.shelf;
}

// A product scan carries the product code or the batch code printed on the label.
export function matchesProduct(item: TPickItem, raw: string) {
  const value = normalize(raw);
  return value === item.sku || value === item.batch;
}

export function getNextPick(items: TPickItem[]) {
  return items.find((item) => item.status === "todo");
}

export function getDoneCount(items: TPickItem[]) {
  return items.filter((item) => item.status !== "todo").length;
}

export function findPackLine(order: TPackOrder, raw: string): TPackLine | undefined {
  const value = normalize(raw);
  return order.lines.find((line) => line.sku === value);
}

export function isFullyScanned(order: TPackOrder) {
  return order.lines.every((line) => line.scanned >= line.quantity);
}

export function getPackUnits(order: TPackOrder) {
  return order.lines.reduce((sum, line) => sum + line.quantity, 0);
}
