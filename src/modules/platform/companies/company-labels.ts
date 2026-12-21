import { formatDate } from "@/lib/formatDate";
import type { TCompany, TCompanyStatus } from "./companies.types";

export const statusLabels: Record<TCompanyStatus, string> = {
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
};

export function getPlanName(company: TCompany) {
  return company.plan?.name ?? "Free trial";
}

function shortDate(iso: string) {
  return formatDate(iso.slice(0, 10));
}

// A line under the plan name, from the subscription status.
export function describeSubscription(company: TCompany) {
  switch (company.subscriptionStatus) {
    case "TRIAL":
      return company.trialEndsAt ? `Trial ends ${shortDate(company.trialEndsAt)}` : "On trial";
    case "ACTIVE":
      return "";
    case "PAST_DUE":
      return "Payment overdue";
    case "ENDED":
      return company.plan ? "Plan ended" : "Trial ended";
    case "CANCELLED":
      return "Cancelled";
  }
}
