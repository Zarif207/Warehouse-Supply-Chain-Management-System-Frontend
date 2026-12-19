import { formatDate } from "@/lib/formatDate";
import type { TPlanUsage } from "@/modules/company/workspace-shell/workspace-session";
import type { TPublicPlan } from "@/modules/shared/plans/plans.types";
import type { TSubscription, TSubscriptionStatus } from "../settings.types";

export const subscriptionLabels: Record<TSubscriptionStatus, string> = {
  trial: "Free trial",
  active: "Active",
  ended: "Ended",
};

export function describeEnd(subscription: TSubscription) {
  const date = formatDate(subscription.endsAt);
  if (subscription.status === "trial") return `The trial ends on ${date}`;
  return subscription.status === "active" ? `Renews on ${date}` : `Ended on ${date}`;
}

// A plan must be big enough for what the company already uses. Returns what is in the way, or "".
export function getPlanBlocker(
  plan: TPublicPlan,
  usage: Pick<TPlanUsage, "warehousesUsed" | "usersUsed">,
) {
  const over: string[] = [];
  if (usage.warehousesUsed > plan.warehouses) over.push(`${usage.warehousesUsed} warehouses`);
  if (usage.usersUsed > plan.users) over.push(`${usage.usersUsed} users`);
  if (over.length === 0) return "";
  return `You use ${over.join(" and ")}. ${plan.name} allows ${describeLimits(plan)}.`;
}

export function describeLimits(plan: TPublicPlan) {
  return `${plan.warehouses} ${plan.warehouses === 1 ? "warehouse" : "warehouses"} and ${plan.users} users`;
}
