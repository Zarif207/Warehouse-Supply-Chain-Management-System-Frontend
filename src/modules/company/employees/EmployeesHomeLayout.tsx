"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useSubscription } from "@/modules/company/settings/subscription/services/subscription.service.hooks";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { EmployeesSection } from "./sections/EmployeesSection";
import { RolePermissionsSection } from "./sections/RolePermissionsSection";

type TEmployeesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function EmployeesHomeLayout(props: TEmployeesHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<EmployeesSkeleton />}>
      <EmployeesContent params={params} />
    </Suspense>
  );
}

function EmployeesContent(props: TEmployeesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  // Only the owner invites employees, sets permissions and makes accounts inactive (PRD roles table).
  // The backend enforces this too; this only shapes the screen.
  const isOwner = role === "owner";
  const warehousesQuery = useWarehouses();
  const subscriptionQuery = useSubscription(isOwner);

  if (!isOwner) return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
  if (warehousesQuery.isPending) return <EmployeesSkeleton />;
  if (warehousesQuery.isError) {
    return (
      <ErrorState
        message={warehousesQuery.error.message}
        onRetry={() => warehousesQuery.refetch()}
      />
    );
  }

  const usage = subscriptionQuery.data;
  const description =
    usage && usage.plan
      ? `${usage.usage.usersUsed} of ${usage.plan.maxUsers} users · suppliers don't count`
      : "Suppliers don't count as users";

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Employees" description={description} />
      <EmployeesSection warehouses={warehousesQuery.data} />
      <RolePermissionsSection />
    </div>
  );
}

function EmployeesSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <PageHeader title="Employees" description="Suppliers don't count as users" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
