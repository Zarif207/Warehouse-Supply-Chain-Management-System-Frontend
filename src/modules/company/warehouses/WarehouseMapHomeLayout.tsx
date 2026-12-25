"use client";

import { ArrowLeft } from "lucide-react";
import { notFound, useSearchParams } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { FloorEditor } from "./sections/FloorEditor";
import { WarehouseMapSection } from "./sections/WarehouseMapSection";
import { useWarehouseMap } from "./services/warehouses.service.hooks";

type TWarehouseMapHomeLayoutProps = {
  params: Promise<{ companySlug: string; warehouseId: string }>;
};

export function WarehouseMapHomeLayout(props: TWarehouseMapHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<MapSkeleton />}>
        <MapContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function MapContent(props: TWarehouseMapHomeLayoutProps) {
  const { params } = props;
  const { companySlug, warehouseId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role } = useWorkspaceSession();
  // `?mode=edit` is the zones and shelves editor (screen 6.4).
  const isEditor = useSearchParams().get("mode") === "edit";
  const mapQuery = useWarehouseMap(warehouseId);

  if (mapQuery.isError) {
    const error = mapQuery.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    return (
      <Panel>
        {isApiError(error) && error.kind === "forbidden" ? (
          <AccessDenied backHref={`${base}/receiving`} />
        ) : (
          <ErrorState error={error} onRetry={() => mapQuery.refetch()} />
        )}
      </Panel>
    );
  }
  if (!mapQuery.data) return <MapSkeleton />;
  const { warehouse } = mapQuery.data;

  if (isEditor) {
    return (
      <FloorEditor key={warehouseId} map={mapQuery.data} base={base} canEdit={role !== "staff"} />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Link
          href={`${base}/warehouses/${warehouse.id}`}
          className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {warehouse.name} structure
        </Link>
        <PageHeader
          title={`Warehouse map · ${warehouse.name}`}
          description="Click a shelf to see what is on it, or search a product to find its shelves."
        />
      </div>
      <WarehouseMapSection map={mapQuery.data} base={base} />
    </div>
  );
}

function MapSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
