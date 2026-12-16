import type { TPublicPlan } from "./plans.types";

// DEMO DATA: the plan list will come from the backend (the Platform Admin can change prices and
// limits). Replace this with a module service and hook (see .ai/rules/api.md). Values follow
// docs/PRD.md, "Subscription plans".
export const demoPublicPlans: TPublicPlan[] = [
  { id: "starter", name: "Starter", price: 500, warehouses: 1, users: 5 },
  { id: "business", name: "Business", price: 1500, warehouses: 5, users: 30 },
];

export const trialDays = 30;
