import type { TPublicPlan } from "./plans.types";

// DEMO DATA: the plan list will come from the backend (the Platform Admin can change prices and
// limits). Replace this with a module service and hook (see .ai/rules/api.md). Values follow
// docs/PRD.md "Subscription plans"; blurbs and highlights follow docs/design Pricing.
export const demoPublicPlans: TPublicPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 500,
    warehouses: 1,
    users: 5,
    blurb: "One warehouse and a small team, with every core feature.",
    highlights: [
      "1 warehouse, 5 users",
      "Batches, expiry and recall",
      "Sales orders, dues and delivery code",
      "Supplier portal, suppliers are free",
    ],
    popular: false,
  },
  {
    id: "business",
    name: "Business",
    price: 1500,
    warehouses: 5,
    users: 30,
    blurb: "Several warehouses, transfers between them, a bigger team.",
    highlights: [
      "5 warehouses, 30 users",
      "Everything in Starter",
      "Transfers and transfer suggestions",
      "Warehouse comparison on the dashboard",
    ],
    popular: true,
  },
];

export const trialDays = 30;
