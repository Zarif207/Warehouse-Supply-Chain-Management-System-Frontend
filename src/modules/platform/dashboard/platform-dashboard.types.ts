import type { TCompany } from "../companies/companies.types";

export type THealthStatus = "operational" | "degraded";

export type THealthCheck = {
  id: string;
  name: string;
  status: THealthStatus;
  detail: string;
};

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
