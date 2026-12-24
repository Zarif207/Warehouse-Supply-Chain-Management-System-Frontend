"use client";

import { Suspense, use } from "react";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { useReorderSuggestions } from "@/modules/company/purchase-orders/services/purchase-orders.service.hooks";
import { useTasks } from "@/modules/company/tasks/services/tasks.service.hooks";
import { buildTaskGroups } from "@/modules/company/tasks/task-groups";
import { useTransferSuggestions } from "@/modules/company/transfers/services/transfers.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  buildApprovals,
  buildMovements,
  buildSpace,
  buildStats,
  buildStockFlow,
  buildSuggestions,
} from "./dashboard-view";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { useDashboard, useStaffDashboard } from "./services/dashboard.service.hooks";
import { ApprovalsSection } from "./sections/ApprovalsSection";
import { MovementsSection } from "./sections/MovementsSection";
import { SalesDashboardSection } from "./sections/SalesDashboardSection";
import { SpaceUsedSection } from "./sections/SpaceUsedSection";
import { StaffTasksSection } from "./sections/StaffTasksSection";
import { StatCards } from "./sections/StatCards";
import { StockFlowSection } from "./sections/StockFlowSection";
import { SuggestionsSection } from "./sections/SuggestionsSection";

type TDashboardHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function DashboardHomeLayout(props: TDashboardHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent params={params} />
    </Suspense>
  );
}

// The server answers a different payload for each role: the owner and the manager get the company
// figures, staff who sell get their open work and orders, other staff get their open jobs.
function DashboardContent(props: TDashboardHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role, permissions } = useWorkspaceSession();
  const base = `/workspace/${companySlug}`;

  if (role === "staff") {
    return permissions.includes("take-sales-orders") ? (
      <SalesDashboard base={base} />
    ) : (
      <StaffDashboard base={base} />
    );
  }
  return <ManagementDashboard role={role} base={base} />;
}

type TBaseProps = { base: string };

function StaffDashboard(props: TBaseProps) {
  const { base } = props;
  const tasksQuery = useTasks();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Dashboard" description="Your jobs for today." />
      {tasksQuery.isPending ? (
        <DashboardSkeleton />
      ) : tasksQuery.isError ? (
        <ErrorState message={tasksQuery.error.message} onRetry={() => tasksQuery.refetch()} />
      ) : (
        <StaffTasksSection groups={buildTaskGroups(tasksQuery.data)} base={base} />
      )}
    </div>
  );
}

function SalesDashboard(props: TBaseProps) {
  const { base } = props;
  const salesQuery = useStaffDashboard();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Dashboard" description="Your work and open orders for today." />
      {salesQuery.isPending ? (
        <DashboardSkeleton />
      ) : salesQuery.isError ? (
        <ErrorState message={salesQuery.error.message} onRetry={() => salesQuery.refetch()} />
      ) : (
        <SalesDashboardSection data={salesQuery.data} base={base} />
      )}
    </div>
  );
}

type TManagementDashboardProps = TBaseProps & { role: "owner" | "manager" };

function ManagementDashboard(props: TManagementDashboardProps) {
  const { role, base } = props;
  const { userName } = useWorkspaceSession();
  const dashboardQuery = useDashboard(role);
  const reorderQuery = useReorderSuggestions();
  const transferQuery = useTransferSuggestions(true);

  if (dashboardQuery.isPending) return <DashboardSkeleton />;
  if (dashboardQuery.isError) {
    return (
      <ErrorState message={dashboardQuery.error.message} onRetry={() => dashboardQuery.refetch()} />
    );
  }

  const data = dashboardQuery.data;
  const approvals = buildApprovals(data);
  const suggestions = buildSuggestions(
    reorderQuery.data?.pages[0]?.data.find((item) => item.orderNow),
    transferQuery.data?.[0],
  );
  const firstName = userName.split(" ")[0];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`Welcome back, ${firstName}`}
        description={`${approvals.length} things and ${suggestions.length} suggestions need you`}
        actions={
          <>
            <Button asChild variant="secondary" size="sm">
              <Link href={`${base}/sales-orders`} prefetch={false}>
                New sales order
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href={`${base}/purchase-orders`} prefetch={false}>
                + New purchase order
              </Link>
            </Button>
          </>
        }
      />
      <StatCards stats={buildStats(data)} base={base} />
      {suggestions.length > 0 && <SuggestionsSection suggestions={suggestions} base={base} />}
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-6">
          <StockFlowSection days={buildStockFlow(data)} />
          <ApprovalsSection approvals={approvals} base={base} />
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <SpaceUsedSection rows={buildSpace(data)} />
        </div>
      </div>
      <MovementsSection rows={buildMovements(data)} />
    </div>
  );
}
