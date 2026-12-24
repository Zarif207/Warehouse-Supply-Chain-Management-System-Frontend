import { formatMoney } from "@/lib/money";
import type { TPlan } from "@/modules/company/settings/settings.types";
import type { TPublicPlan } from "./plans.types";

// The default of the PRD. The platform settings hold the real value, but only the platform admin
// can read them, so the public pages show this one.
export const trialDays = 30;

// The server sends prices and limits; the sentences around them are written here, keyed by plan
// code (docs/design Pricing). Transfers are on every plan.
const copy: Record<string, Pick<TPublicPlan, "blurb" | "popular"> & { highlights: string[] }> = {
  STARTER: {
    blurb: "One warehouse and a small team, with every core feature.",
    popular: false,
    highlights: [
      "Batches, expiry and recall",
      "Sales orders, dues and delivery code",
      "Transfers between warehouses",
      "Supplier portal, suppliers are free",
    ],
  },
  BUSINESS: {
    blurb: "Several warehouses and a bigger team.",
    popular: true,
    highlights: ["Everything in Starter", "Warehouse comparison on the dashboard"],
  },
};

function describeLimits(plan: TPlan) {
  const warehouses = plan.maxWarehouses === 1 ? "1 warehouse" : `${plan.maxWarehouses} warehouses`;
  return `${warehouses}, ${plan.maxUsers} users`;
}

// Active plans, cheapest first. A plan the app has no text for still shows, with its limits.
export function toPublicPlans(plans: TPlan[]): TPublicPlan[] {
  return plans
    .filter((plan) => plan.isActive)
    .sort((a, b) => Number(a.monthlyPrice) - Number(b.monthlyPrice))
    .map((plan) => {
      const text = copy[plan.code];
      return {
        ...plan,
        blurb:
          text?.blurb ?? `${formatMoney(plan.monthlyPrice)} a month for ${describeLimits(plan)}.`,
        highlights: [describeLimits(plan), ...(text?.highlights ?? [])],
        popular: text?.popular ?? false,
      };
    });
}
