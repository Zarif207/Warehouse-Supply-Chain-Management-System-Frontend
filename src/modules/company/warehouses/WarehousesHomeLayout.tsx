"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import { useSubscription } from "@/modules/company/settings/subscription/services/subscription.service.hooks";
import { toPlanUsage } from "@/modules/company/workspace-shell/plan-usage";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { WarehousesSection } from "./sections/WarehousesSection";
import { useWarehouses } from "./services/warehouses.service.hooks";

type TWarehousesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function WarehousesHomeLayout(props: TWarehousesHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<WarehousesSkeleton />}>
      <WarehousesContent params={params} />
    </Suspense>
  );
}

function WarehousesContent(props: TWarehousesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const warehousesQuery = useWarehouses();
  const subscriptionQuery = useSubscription(role === "owner");
  const planUsage = subscriptionQuery.data ? toPlanUsage(subscriptionQuery.data) : null;
  const base = `/workspace/${companySlug}`;

  // Only the owner creates and manages warehouses (PRD roles table). The backend enforces this too.
  if (role !== "owner") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }
  if (warehousesQuery.isPending) return <WarehousesSkeleton />;
  if (warehousesQuery.isError) {
    const error = warehousesQuery.error;
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => warehousesQuery.refetch()} />;
  }

  const warehouses = warehousesQuery.data;
  const total = warehouses.reduce((sum, warehouse) => sum + warehouse.shelvesTotal, 0);
  const used = warehouses.reduce((sum, warehouse) => sum + warehouse.shelvesUsed, 0);
  const share = total === 0 ? 0 : Math.round((used / total) * 100);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Warehouses"
        description={`${warehouses.length} warehouses · ${formatCount(total)} shelves · ${share}% of shelves in use`}
      />
      <WarehousesSection
        warehouses={warehouses}
        base={base}
        planName={planUsage?.planName}
        warehousesLimit={planUsage?.warehousesLimit}
      />
    </div>
  );
}

function WarehousesSkeleton() {
  return (
    <div className="flex flex-col gap-8" aria-hidden="true">
      <Skeleton className="h-16 w-full" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-56 w-full" />
      </div>
    </div>
  );
}
