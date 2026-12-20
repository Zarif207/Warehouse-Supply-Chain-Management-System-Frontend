"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderPlanUsage } from "@/modules/company/workspace-shell/plan-usage.demo";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoEmployees, demoWarehouseOptions } from "./employees.demo";
import { RolePermissionsSection } from "./sections/RolePermissionsSection";
import { EmployeesSection } from "./sections/EmployeesSection";

type TEmployeesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function EmployeesHomeLayout(props: TEmployeesHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Employees" description={describeUsers()} />
      <Suspense fallback={<EmployeesSkeleton />}>
        <EmployeesContent params={params} />
      </Suspense>
    </div>
  );
}

function EmployeesContent(props: TEmployeesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();

  // Only the owner invites employees, sets permissions and makes accounts inactive (PRD roles table).
  // The backend enforces this too; this only shapes the screen.
  if (role !== "owner") {
    return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
  }

  return (
    <>
      <EmployeesSection initialEmployees={demoEmployees} warehouses={demoWarehouseOptions} />
      <RolePermissionsSection />
    </>
  );
}

function describeUsers() {
  const used = demoEmployees.filter((employee) => employee.status !== "inactive").length;
  return `${used} of ${placeholderPlanUsage.usersLimit} users · suppliers don't count`;
}

function EmployeesSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
