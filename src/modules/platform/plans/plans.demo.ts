import type { TPlan } from "./plans.types";

// DEMO DATA: no backend contract exists for plans yet. Replace this with a module service and
// hook (see .ai/rules/api.md) when the contract is confirmed. Never use it in production.
// Values follow docs/PRD.md, "Subscription plans" and "AI assistant".
export const demoPlans: TPlan[] = [
  { id: "starter", name: "Starter", price: 500, warehouses: 1, users: 5 },
  { id: "business", name: "Business", price: 1500, warehouses: 5, users: 30 },
];

export const demoAiQuestionsPerDay = 10;
export const trialDays = 30;
