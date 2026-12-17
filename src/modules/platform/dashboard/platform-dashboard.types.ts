import type { TCompany } from "../companies/companies.types";
import type { THealthCheck } from "../system-health/system-health.types";

export type TPlatformDashboard = {
  companies: {
    total: number;
    active: number;
    suspended: number;
  };
  plansInUse: {
    starter: number;
    business: number;
    trial: number;
  };
  openProblemReports: number;
  health: THealthCheck[];
  recentCompanies: TCompany[];
};
