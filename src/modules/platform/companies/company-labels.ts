import type { TCompanyPlan, TCompanyStatus } from "./companies.types";

export const planLabels: Record<TCompanyPlan, string> = {
  trial: "Free trial",
  starter: "Starter",
  business: "Business",
};

export const statusLabels: Record<TCompanyStatus, string> = {
  active: "Active",
  suspended: "Suspended",
  ended: "Ended",
};

// Monthly price in BDT. The free trial costs nothing. Payments run in test mode for now.
export const planMonthly: Record<TCompanyPlan, number> = {
  trial: 0,
  starter: 500,
  business: 1500,
};
