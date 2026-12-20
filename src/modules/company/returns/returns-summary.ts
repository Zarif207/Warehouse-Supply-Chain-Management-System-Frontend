import type { TReturn } from "./returns.types";

export function isInQuarantine(item: TReturn) {
  return item.lines.some((line) => line.decision === "");
}

export function getReturnValue(item: TReturn) {
  return item.lines.reduce((sum, line) => sum + line.quantity * line.sellPrice, 0);
}

export function getPutBackPieces(returns: TReturn[]) {
  return returns
    .flatMap((item) => item.lines)
    .filter((line) => line.decision === "put_back")
    .reduce((sum, line) => sum + line.quantity, 0);
}

// PRD: a disposed piece is a loss, counted at the buying price.
export function getDisposedLoss(returns: TReturn[]) {
  return returns
    .flatMap((item) => item.lines)
    .filter((line) => line.decision === "dispose")
    .reduce((sum, line) => sum + line.quantity * line.buyPrice, 0);
}
