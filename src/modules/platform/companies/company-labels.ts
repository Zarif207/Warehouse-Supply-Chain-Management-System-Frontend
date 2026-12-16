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
