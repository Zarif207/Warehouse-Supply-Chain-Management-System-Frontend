import type { TCompany } from "../companies/companies.types";

export function countOnTrial(companies: TCompany[]) {
  return companies.filter((company) => company.subscriptionStatus === "TRIAL").length;
}

// Paying means the subscription is active; an overdue one is on the plan but not paying.
export function countPaying(companies: TCompany[], planId?: string) {
  return companies.filter(
    (company) =>
      company.subscriptionStatus === "ACTIVE" &&
      company.plan !== null &&
      (planId === undefined || company.plan.id === planId),
  ).length;
}

export function countOnPlan(companies: TCompany[], planId: string) {
  return companies.filter(
    (company) =>
      company.plan?.id === planId &&
      (company.subscriptionStatus === "ACTIVE" || company.subscriptionStatus === "PAST_DUE"),
  ).length;
}
