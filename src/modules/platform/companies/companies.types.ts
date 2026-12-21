import { z } from "zod";
import { subscriptionStatuses } from "@/modules/company/settings/settings.types";

// A company is either working or suspended by the platform. Whether it pays is a separate fact,
// the subscription status.
export const companyStatuses = ["ACTIVE", "SUSPENDED"] as const;
export type TCompanyStatus = (typeof companyStatuses)[number];

export const companySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  status: z.enum(companyStatuses),
  owner: z.object({ name: z.string(), email: z.string() }),
  subscriptionStatus: z.enum(subscriptionStatuses),
  // Null during the trial, before a plan is chosen.
  plan: z.object({ id: z.string(), code: z.string(), name: z.string() }).nullable(),
  trialEndsAt: z.string().nullable(),
  warehousesUsed: z.number(),
  usersUsed: z.number(),
  warehousesLimit: z.number(),
  usersLimit: z.number(),
  createdAt: z.string(),
});
export type TCompany = z.infer<typeof companySchema>;

export type TCompanyFilters = {
  q: string;
  status: "all" | TCompanyStatus;
  // A plan code, "TRIAL" for companies without a plan, or "all".
  plan: string;
};
