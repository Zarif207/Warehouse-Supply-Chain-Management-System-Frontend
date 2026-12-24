import { z } from "zod";
import { moneySchema } from "@/types/api/common";

export const platformPlanSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  monthlyPrice: moneySchema,
  maxWarehouses: z.number(),
  maxUsers: z.number(),
  isActive: z.boolean(),
  // Companies on this plan, for the card.
  companyCount: z.number().optional(),
});
export type TPlatformPlan = z.infer<typeof platformPlanSchema>;

export const platformSettingsSchema = z.object({
  trialDays: z.number(),
  aiDailyTypedLimit: z.number(),
});
export type TPlatformSettings = z.infer<typeof platformSettingsSchema>;

// The fields the platform admin can change on one plan.
export type TPlanChange = {
  monthlyPrice: string;
  maxWarehouses: number;
  maxUsers: number;
};
