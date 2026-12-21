import type { TPackLine, TPickItem, TPickLine } from "./picking.types";

function normalize(raw: string) {
  return raw.trim().toUpperCase();
}

export function matchesShelf(item: TPickItem, raw: string) {
  return normalize(raw) === item.shelfCode.toUpperCase();
}

// A product scan carries the barcode, the product code or the batch code printed on the label.
export function matchesProduct(item: TPickItem, raw: string) {
  const value = normalize(raw);
  return [item.product.barcode, item.product.sku, item.batchNumber].some(
    (code) => !!code && normalize(code) === value,
  );
}

export function matchesPackLine(line: TPackLine, raw: string) {
  const value = normalize(raw);
  return [line.product.barcode, line.product.sku].some(
    (code) => !!code && normalize(code) === value,
  );
}

export function getNextPick(items: TPickItem[]) {
  return items.find((item) => item.status === "todo");
}

export function getDoneCount(items: TPickItem[]) {
  return items.filter((item) => item.status !== "todo").length;
}

// Groups the pick lines of one warehouse into shelf stops, in shelf order.
export function buildPickItems(lines: TPickLine[]): TPickItem[] {
  const groups = new Map<string, TPickLine[]>();
  for (const line of lines) {
    const key = `${line.shelf.id}:${line.product.id}:${line.batch?.id ?? "none"}`;
    groups.set(key, [...(groups.get(key) ?? []), line]);
  }
  return [...groups]
    .map(([key, group]) => {
      const quantity = group.reduce((sum, line) => sum + line.quantity, 0);
      const picked = group.reduce((sum, line) => sum + line.pickedQuantity, 0);
      const missing = group.reduce((sum, line) => sum + (line.quantityMissing ?? 0), 0);
      const remaining = quantity - picked - missing;
      const status = remaining > 0 ? "todo" : missing > 0 ? "missing" : "picked";
      return {
        key,
        shelfCode: group[0].shelf.code,
        product: group[0].product,
        batchNumber: group[0].batch?.batchNumber ?? "",
        quantity,
        remaining,
        lines: group,
        status: status as TPickItem["status"],
      };
    })
    .sort((a, b) => a.shelfCode.localeCompare(b.shelfCode, undefined, { numeric: true }));
}

export function isFullyScanned(lines: TPackLine[]) {
  return lines.every((line) => line.scanned >= line.quantity);
}

export function getPackUnits(lines: TPackLine[]) {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}
