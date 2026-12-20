"use client";

import { Suspense, use } from "react";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getDemoDashboard } from "./dashboard.demo";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { ApprovalsSection } from "./sections/ApprovalsSection";
import { MovementsSection } from "./sections/MovementsSection";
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
  const { role, userName } = useWorkspaceSession();

  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent params={params} role={role} userName={userName} />
    </Suspense>
  );
}

type TDashboardContentProps = {
  params: Promise<{ companySlug: string }>;
  role: TWorkspaceRole;
  userName: string;
};

function DashboardContent(props: TDashboardContentProps) {
  const { params, role, userName } = props;
  const { companySlug } = use(params);
  const base = `/workspace/${companySlug}`;
  const data = getDemoDashboard(role);

  if (data.variant === "staff") {
    return (
      <div className="flex flex-col gap-8">
        <PageHeader title="Dashboard" description="Your jobs for today." />
        <StaffTasksSection tasks={data.tasks} upNext={data.upNext} base={base} />
      </div>
    );
  }

  const firstName = userName.split(" ")[0];
  const waiting = `${data.approvals.length} approvals and ${data.suggestions.length} suggestions need you`;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`Welcome back, ${firstName}`}
        description={waiting}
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
      <StatCards stats={data.stats} base={base} />
      <SuggestionsSection suggestions={data.suggestions} base={base} />
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-6">
          <StockFlowSection days={data.stockFlow} />
          <ApprovalsSection approvals={data.approvals} base={base} />
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <SpaceUsedSection rows={data.space} />
        </div>
      </div>
      <MovementsSection rows={data.movements} />
    </div>
  );
}
