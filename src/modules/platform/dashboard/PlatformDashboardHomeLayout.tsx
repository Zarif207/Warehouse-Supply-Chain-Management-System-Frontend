"use client";

import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { SystemHealthCard } from "../system-health/SystemHealthCard";
import { PlatformStatCards } from "./sections/PlatformStatCards";
import { RecentCompaniesSection } from "./sections/RecentCompaniesSection";
import { usePlatformDashboard } from "./services/platform-dashboard.service.hooks";

export function PlatformDashboardHomeLayout() {
  const dashboardQuery = usePlatformDashboard();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description="Companies, plans and the health of the platform."
      />
      {dashboardQuery.isPending ? (
        <div className="flex flex-col gap-8" aria-hidden="true">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-72 w-full" />
        </div>
      ) : dashboardQuery.isError ? (
        <ErrorState
          message={dashboardQuery.error.message}
          onRetry={() => dashboardQuery.refetch()}
        />
      ) : (
        <>
          <PlatformStatCards data={dashboardQuery.data} />
          <div className="grid gap-8 xl:grid-cols-2">
            <RecentCompaniesSection companies={dashboardQuery.data.recentCompanies} />
            <SystemHealthCard checks={dashboardQuery.data.health} />
          </div>
        </>
      )}
    </div>
  );
}
