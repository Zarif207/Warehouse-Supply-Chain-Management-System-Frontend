import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import { getDemoDashboard } from "./dashboard.demo";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { AlertsSection } from "./sections/AlertsSection";
import { StaffTasksSection } from "./sections/StaffTasksSection";
import { StatCards } from "./sections/StatCards";
import { WarehouseComparisonSection } from "./sections/WarehouseComparisonSection";

type TDashboardHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function DashboardHomeLayout(props: TDashboardHomeLayoutProps) {
  const { params } = props;
  const { role } = placeholderSession;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Dashboard" description={getDescription(role)} />
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent params={params} role={role} />
      </Suspense>
    </div>
  );
}

type TDashboardContentProps = {
  params: Promise<{ companySlug: string }>;
  role: TWorkspaceRole;
};

async function DashboardContent(props: TDashboardContentProps) {
  const { params, role } = props;
  const { companySlug } = await params;
  const base = `/workspace/${companySlug}`;
  const data = getDemoDashboard(role);

  if (data.variant === "staff") {
    return <StaffTasksSection tasks={data.tasks} upNext={data.upNext} base={base} />;
  }

  return (
    <div className="flex flex-col gap-8">
      <StatCards stats={data.stats} base={base} />
      <AlertsSection alerts={data.alerts} base={base} />
      <WarehouseComparisonSection
        warehouses={data.warehouses}
        title={data.scope === "company" ? "Warehouse comparison" : "Your warehouses"}
      />
    </div>
  );
}

function getDescription(role: TWorkspaceRole) {
  if (role === "owner") return "Your whole company at a glance.";
  if (role === "manager") return "The warehouses you manage at a glance.";
  return "Your jobs for today.";
}
