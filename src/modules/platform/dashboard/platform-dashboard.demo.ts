import { demoCompanies } from "../companies/companies.demo";
import { demoHealth } from "../system-health/system-health.demo";
import type { TPlatformDashboard } from "./platform-dashboard.types";

// DEMO DATA: no backend contract exists for the platform dashboard yet. Company counts come from the
// demo company list so both pages agree. Replace this with a module service and hook
// (see .ai/rules/api.md) when the contract is confirmed. Never use it in production.
export function getDemoPlatformDashboard(): TPlatformDashboard {
  const countBy = (predicate: (company: (typeof demoCompanies)[number]) => boolean) =>
    demoCompanies.filter(predicate).length;

  return {
    companies: {
      total: demoCompanies.length,
      active: countBy((company) => company.status === "active"),
      suspended: countBy((company) => company.status === "suspended"),
    },
    plansInUse: {
      starter: countBy((company) => company.plan === "starter"),
      business: countBy((company) => company.plan === "business"),
      trial: countBy((company) => company.plan === "trial"),
    },
    openProblemReports: 3,
    health: demoHealth,
    recentCompanies: [...demoCompanies]
      .sort((a, b) => b.joinedOn.localeCompare(a.joinedOn))
      .slice(0, 5),
  };
}
