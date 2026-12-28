"use client";

import { ErrorState } from "@/components/ErrorState";
import { useCompanies } from "../companies/services/companies.service.hooks";
import { usePlatformPlans } from "../plans/services/plans.service.hooks";
import { useReports } from "../problem-reports/services/problem-reports.service.hooks";
import { useHealth } from "../system-health/services/system-health.service.hooks";
import { CompaniesTableCard } from "./sections/CompaniesTableCard";
import { DashboardSkeleton } from "./sections/DashboardSkeleton";
import { OverviewBoard } from "./sections/OverviewBoard";
import { WaitingReportCard } from "./sections/WaitingReportCard";
import { usePlatformDashboard } from "./services/platform-dashboard.service.hooks";

export function PlatformDashboardHomeLayout() {
  const dashboardQuery = usePlatformDashboard();
  const companiesQuery = useCompanies({ q: "", status: "all", plan: "all" });
  // Open reports are the ones nobody has taken up yet.
  const reportsQuery = useReports({ status: "OPEN" });
  const plansQuery = usePlatformPlans();
  const healthQuery = useHealth();

  if (dashboardQuery.isPending || companiesQuery.isPending || reportsQuery.isPending) {
    return <DashboardSkeleton />;
  }

  const failed = dashboardQuery.error ?? companiesQuery.error;
  if (failed || !dashboardQuery.data) {
    return (
      <ErrorState
        error={failed}
        className="shadow-card"
        onRetry={() => {
          void dashboardQuery.refetch();
          void companiesQuery.refetch();
        }}
      />
    );
  }

  const companies = companiesQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const reports = reportsQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const waiting = reportsQuery.data
    ? { total: reportsQuery.data.pages.at(-1)?.meta?.total ?? reports.length, reports }
    : undefined;

  return (
    <div className="flex flex-col gap-4">
      <OverviewBoard
        data={dashboardQuery.data}
        companies={companies}
        plans={plansQuery.data}
        waiting={waiting}
        checks={healthQuery.data}
      />
      <div className="grid gap-4 lg:min-h-97 lg:grid-cols-3">
        <CompaniesTableCard companies={companies} />
        <WaitingReportCard
          report={reports[0]}
          error={reportsQuery.data ? null : reportsQuery.error}
          onRetry={() => void reportsQuery.refetch()}
        />
      </div>
    </div>
  );
}
