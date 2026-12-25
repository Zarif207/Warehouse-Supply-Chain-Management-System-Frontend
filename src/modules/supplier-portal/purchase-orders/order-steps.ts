import type { TPortalOrder } from "../portal.types";

export type TStepState = "done" | "current" | "failed" | "todo";

export type TOrderStep = { label: string; state: TStepState };

// Sent, answered, on the way, arrived: where this order is now.
export function getOrderSteps(order: TPortalOrder): TOrderStep[] {
  const { status, promisedDeliveryDate } = order;
  const step = (label: string, state: TStepState): TOrderStep => ({ label, state });
  const sent = step("Sent to you", "done");
  const saidYes = step("You said yes", "done");
  const onTheWay = step("On the way", "todo");
  const arrived = step("Arrived", "todo");

  if (status === "APPROVED") return [sent, step("Your answer", "current"), onTheWay, arrived];
  if (status === "ACCEPTED") return [sent, saidYes, step("On the way", "current"), arrived];
  if (status === "PARTLY_RECEIVED") {
    return [sent, saidYes, step("Partly arrived", "current"), arrived];
  }
  if (status === "DECLINED") return [sent, step("You said no", "failed"), onTheWay, arrived];
  if (status === "CANCELLED") {
    // A promised day means the order was accepted before it was cancelled.
    return promisedDeliveryDate
      ? [sent, saidYes, step("Cancelled", "failed"), arrived]
      : [sent, step("Cancelled", "failed"), onTheWay, arrived];
  }
  return [
    sent,
    saidYes,
    step("On the way", "done"),
    step(status === "CLOSED" ? "Closed" : "Arrived", "done"),
  ];
}

// The step the order stands on: the open or failed one, else the last.
export function activeStepIndex(steps: TOrderStep[]) {
  const index = steps.findIndex((step) => step.state === "current" || step.state === "failed");
  return index === -1 ? steps.length - 1 : index;
}
