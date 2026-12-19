import type { TPublicPlan } from "@/modules/shared/plans/plans.types";

export type TCompanyDetails = {
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
};

// What the owner allowed one manager to approve. It is edited on the Employees page.
export type TApprovalLimit = {
  id: string;
  name: string;
  warehouse: string;
  canApprove: boolean;
  // BDT. Used only when canApprove is true.
  limit: number;
};

export type TSubscriptionStatus = "trial" | "active" | "ended";

export type TSubscription = {
  status: TSubscriptionStatus;
  // Null during the trial, when no plan was chosen yet.
  planId: TPublicPlan["id"] | null;
  // ISO date when the trial ends, or when the paid plan renews or ended.
  endsAt: string;
};

// The PRD default. The owner can choose from 1 day to 365 days.
export const defaultExpiringSoonDays = 30;
export const maxExpiringSoonDays = 365;
