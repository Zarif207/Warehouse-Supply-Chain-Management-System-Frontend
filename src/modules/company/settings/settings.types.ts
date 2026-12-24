import { z } from "zod";
import { moneySchema } from "@/types/api/common";

// `GET /company/settings`. Address, phone and email print on invoices, so they may be empty.
export const companySettingsSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  address: z.string().nullable(),
  city: z.string().nullable(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  expiringSoonDays: z.number(),
  openingLockedAt: z.string().nullable(),
  onboardingStep: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type TCompanySettings = z.infer<typeof companySettingsSchema>;

// The fields of the details form, kept as text.
export type TCompanyDetails = {
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
};

export const subscriptionStatuses = ["TRIAL", "ACTIVE", "PAST_DUE", "ENDED", "CANCELLED"] as const;
export type TSubscriptionStatus = (typeof subscriptionStatuses)[number];

export const planSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  monthlyPrice: moneySchema,
  maxWarehouses: z.number(),
  maxUsers: z.number(),
  isActive: z.boolean(),
});
export type TPlan = z.infer<typeof planSchema>;

export const subscriptionSchema = z.object({
  id: z.string(),
  status: z.enum(subscriptionStatuses),
  trialEndsAt: z.string().nullable(),
  currentPeriodEnd: z.string().nullable(),
  provider: z.string().nullable(),
  // Null during the trial, when no plan was chosen yet.
  plan: planSchema.nullable(),
  usage: z.object({ warehousesUsed: z.number(), usersUsed: z.number() }),
});
export type TSubscription = z.infer<typeof subscriptionSchema>;

// The PRD default. The owner can choose from 1 day to 365 days.
export const defaultExpiringSoonDays = 30;
export const maxExpiringSoonDays = 365;
