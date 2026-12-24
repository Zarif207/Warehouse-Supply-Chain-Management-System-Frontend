import { z } from "zod";
import { companySchema } from "../companies/companies.types";
import { healthCheckSchema } from "../system-health/system-health.types";

export const platformDashboardSchema = z.object({
  companies: z.object({ total: z.number(), active: z.number(), suspended: z.number() }),
  plansInUse: z.object({ starter: z.number(), business: z.number(), trial: z.number() }),
  openProblemReports: z.number(),
  health: z.array(healthCheckSchema),
  recentCompanies: z.array(companySchema),
});
export type TPlatformDashboard = z.infer<typeof platformDashboardSchema>;
