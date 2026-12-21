"use client";

import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { usePortalCompany } from "../portal-company";
import { usePortalDashboard } from "../services/portal.service.hooks";
import { PortalDashboardSection } from "./sections/PortalDashboardSection";

export function PortalDashboardHomeLayout() {
  const { company, userName } = usePortalCompany();
  const dashboardQuery = usePortalDashboard();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description={`Welcome, ${userName}. New orders, delivery dates and payments for ${company.name}.`}
      />
      {dashboardQuery.isPending ? (
        <Skeleton className="h-64 w-full" />
      ) : dashboardQuery.isError ? (
        <ErrorState
          message={dashboardQuery.error.message}
          onRetry={() => dashboardQuery.refetch()}
        />
      ) : (
        <PortalDashboardSection dashboard={dashboardQuery.data} />
      )}
    </div>
  );
}
