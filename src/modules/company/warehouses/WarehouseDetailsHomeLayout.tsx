"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { WarehouseStructureSection } from "./sections/WarehouseStructureSection";
import { useWarehouse, useWarehouseMap } from "./services/warehouses.service.hooks";

type TWarehouseDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; warehouseId: string }>;
};

export function WarehouseDetailsHomeLayout(props: TWarehouseDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TWarehouseDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, warehouseId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role } = useWorkspaceSession();
  const warehouseQuery = useWarehouse(warehouseId);
  const mapQuery = useWarehouseMap(warehouseId);

  // The owner works in every warehouse; a manager only in assigned ones. Staff use the map page instead.
  if (role === "staff") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }
  const failed = warehouseQuery.isError ? warehouseQuery : mapQuery.isError ? mapQuery : null;
  if (failed?.error) {
    const error = failed.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => failed.refetch()} />;
  }
  if (!warehouseQuery.data || !mapQuery.data) return <DetailsSkeleton />;
  const warehouse = warehouseQuery.data;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        {role === "owner" && (
          <Link
            href={`${base}/warehouses`}
            className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All warehouses
          </Link>
        )}
        <PageHeader
          title={warehouse.name}
          description={`${warehouse.address}. Manager: ${warehouse.managers.map((manager) => manager.name).join(", ") || "none yet"}.`}
          actions={
            <Button asChild variant="secondary">
              <Link href={`${base}/warehouses/${warehouse.id}/map`}>Open the map</Link>
            </Button>
          }
        />
      </div>
      <WarehouseStructureSection warehouseId={warehouse.id} map={mapQuery.data} />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-8" aria-hidden="true">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
