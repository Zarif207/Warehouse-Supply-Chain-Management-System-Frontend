import { formatDate } from "@/lib/formatDate";
import type { TPlanUsage } from "@/modules/company/workspace-shell/plan-usage";
import type { TPlan, TSubscription, TSubscriptionStatus } from "../settings.types";

export const subscriptionLabels: Record<TSubscriptionStatus, string> = {
  TRIAL: "Free trial",
  ACTIVE: "Active",
  PAST_DUE: "Payment overdue",
  ENDED: "Ended",
  CANCELLED: "Cancelled",
};

// Purchase orders and receiving stop when the plan is not paid for (PRD subscription rules).
export function isRestricted(status: TSubscriptionStatus) {
  return status === "ENDED" || status === "CANCELLED";
}

function shortDate(iso: string | null) {
  return iso ? formatDate(iso.slice(0, 10)) : "an unknown date";
}

export function describeEnd(subscription: TSubscription) {
  const { status, trialEndsAt, currentPeriodEnd } = subscription;
  switch (status) {
    case "TRIAL":
      return `The trial ends on ${shortDate(trialEndsAt)}`;
    case "ACTIVE":
      return `Renews on ${shortDate(currentPeriodEnd)}`;
    case "PAST_DUE":
      return `The payment for the period ending ${shortDate(currentPeriodEnd)} did not go through`;
    case "ENDED":
      return `Ended on ${shortDate(currentPeriodEnd ?? trialEndsAt)}`;
    case "CANCELLED":
      return `Cancelled. Runs until ${shortDate(currentPeriodEnd)}`;
  }
}

// A plan must be big enough for what the company already uses. Returns what is in the way, or "".
export function getPlanBlocker(
  plan: TPlan,
  usage: Pick<TPlanUsage, "warehousesUsed" | "usersUsed">,
) {
  const over: string[] = [];
  if (usage.warehousesUsed > plan.maxWarehouses) over.push(`${usage.warehousesUsed} warehouses`);
  if (usage.usersUsed > plan.maxUsers) over.push(`${usage.usersUsed} users`);
  if (over.length === 0) return "";
  return `You use ${over.join(" and ")}. ${plan.name} allows ${describeLimits(plan)}.`;
}

export function describeLimits(plan: TPlan) {
  return `${plan.maxWarehouses} ${plan.maxWarehouses === 1 ? "warehouse" : "warehouses"} and ${plan.maxUsers} users`;
}
