import type { TSubscription } from "@/modules/company/settings/settings.types";

export type TPlanUsage = {
  planName: string;
  warehousesUsed: number;
  warehousesLimit: number;
  usersUsed: number;
  usersLimit: number;
};

// A trial without a chosen plan has no limits to show.
export function toPlanUsage(subscription: TSubscription): TPlanUsage | null {
  const { plan, usage } = subscription;
  if (!plan) return null;
  return {
    planName: plan.name,
    warehousesUsed: usage.warehousesUsed,
    warehousesLimit: plan.maxWarehouses,
    usersUsed: usage.usersUsed,
    usersLimit: plan.maxUsers,
  };
}
