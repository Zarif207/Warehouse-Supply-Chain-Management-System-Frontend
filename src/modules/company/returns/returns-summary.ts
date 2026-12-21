import { addMoney, multiplyMoney } from "@/lib/money";
import type { TReturn } from "./returns.types";

export function isInQuarantine(item: TReturn) {
  return item.status === "IN_QUARANTINE";
}

export function getReturnPieces(item: TReturn) {
  return item.items.reduce((sum, line) => sum + line.quantity, 0);
}

export function getPutBackPieces(returns: TReturn[]) {
  return returns
    .flatMap((item) => item.items)
    .filter((line) => line.decision?.disposition === "PUT_BACK")
    .reduce((sum, line) => sum + line.quantity, 0);
}

// PRD: a disposed piece is a loss. The return line holds the selling price, so the loss shown here
// is at that price until the backend sends the buying cost with a disposal.
export function getDisposedValue(returns: TReturn[]) {
  return addMoney(
    "0.00",
    ...returns
      .flatMap((item) => item.items)
      .filter((line) => line.decision?.disposition === "DISPOSE")
      .map((line) => multiplyMoney(line.unitPrice, line.quantity)),
  );
}
