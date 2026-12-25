import { formatCount } from "@/lib/formatNumber";
import type { TPickLine, TPickTask } from "./picking.types";

export type TPickStop = {
  key: string;
  shelf: TPickLine["shelf"];
  product: TPickLine["product"];
  batchNumber: string | null;
  warehouseId: string;
  quantity: number;
  remaining: number;
  lines: TPickLine[];
};

export type TPickProgress = {
  products: number;
  donePieces: number;
  doneProducts: number;
  missingPieces: number;
  percent: number;
};

function byShelf(a: TPickStop, b: TPickStop) {
  return a.shelf.code.localeCompare(b.shelf.code, undefined, { numeric: true });
}

// One stop is one product of one batch on one shelf, in the order the shelves are walked.
export function buildStops(lines: TPickLine[]): TPickStop[] {
  const groups = new Map<string, TPickLine[]>();
  for (const line of lines) {
    const key = `${line.shelf.id}:${line.product.id}:${line.batch?.batchNumber ?? ""}`;
    groups.set(key, [...(groups.get(key) ?? []), line]);
  }
  return [...groups]
    .map(([key, group]) => {
      const quantity = group.reduce((sum, line) => sum + line.quantity, 0);
      const picked = group.reduce((sum, line) => sum + line.pickedQuantity, 0);
      return {
        key,
        shelf: group[0].shelf,
        product: group[0].product,
        batchNumber: group[0].batch?.batchNumber ?? null,
        warehouseId: group[0].warehouse.id,
        quantity,
        remaining: Math.max(0, quantity - picked),
        lines: group,
      };
    })
    .sort(byShelf);
}

export function progressOf(lines: TPickLine[]): TPickProgress {
  const left = new Map<string, number>();
  let donePieces = 0;
  let missingPieces = 0;
  for (const line of lines) {
    const missing = Math.max(0, line.quantity - line.pickedQuantity);
    left.set(line.product.id, (left.get(line.product.id) ?? 0) + missing);
    donePieces += line.pickedQuantity;
    missingPieces += missing;
  }
  const products = left.size;
  const doneProducts = [...left.values()].filter((missing) => missing === 0).length;
  const percent = products === 0 ? 0 : Math.round((doneProducts / products) * 100);
  return { products, doneProducts, donePieces, missingPieces, percent };
}

export function linesByOrder(lines: TPickLine[]) {
  const orders = new Map<string, TPickLine[]>();
  for (const line of lines) {
    const id = line.salesOrder.id;
    orders.set(id, [...(orders.get(id) ?? []), line]);
  }
  return orders;
}

export type TPickChoice = { task: TPickTask; progress: TPickProgress };

// The one to suggest comes first: started before not started, then the earliest wanted day.
export function orderChoices(tasks: TPickTask[], lines: TPickLine[]): TPickChoice[] {
  const byOrder = linesByOrder(lines);
  const choices = tasks.map((task) => ({ task, progress: progressOf(byOrder.get(task.id) ?? []) }));
  const isStarted = (choice: TPickChoice) => Number(choice.progress.donePieces > 0);
  const day = (choice: TPickChoice) => choice.task.requestedDeliveryDate?.slice(0, 10) ?? "9999";
  return choices.sort((a, b) => isStarted(b) - isStarted(a) || day(a).localeCompare(day(b)));
}

// A scan carries the barcode or the product code printed on the label.
export function matchesCode(product: { sku: string; barcode: string | null }, raw: string) {
  const value = raw.trim().toUpperCase();
  return [product.barcode, product.sku].some((code) => !!code && code.toUpperCase() === value);
}

// "1 piece", "1,400 pieces"
export function countOf(count: number, word: string) {
  return `${formatCount(count)} ${word}${count === 1 ? "" : "s"}`;
}
