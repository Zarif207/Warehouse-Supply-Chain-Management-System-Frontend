"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { NotFoundState } from "@/components/NotFoundState";
import { PageBody, Panel } from "@/components/Panel";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { WarehouseBanner, WarehouseBannerSkeleton } from "./sections/WarehouseBanner";
import { WarehouseNeeds } from "./sections/WarehouseNeeds";
import { ZoneShelves, ZoneShelvesSkeleton } from "./sections/ZoneShelves";
import { useWarehouse, useWarehouseMap } from "./services/warehouses.service.hooks";

type TWarehouseDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; warehouseId: string }>;
};

export function WarehouseDetailsHomeLayout(props: TWarehouseDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<DetailsSkeleton />}>
        <DetailsContent params={params} />
      </Suspense>
    </PageBody>
  );
}

function DetailsContent(props: TWarehouseDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, warehouseId } = use(params);
  const base = `/workspace/${companySlug}`;
  const { role } = useWorkspaceSession();
  const isStaff = role === "staff";
  const warehouseQuery = useWarehouse(warehouseId, !isStaff);
  const mapQuery = useWarehouseMap(warehouseId, !isStaff);

  // The owner works in every warehouse; a manager only in assigned ones.
  if (isStaff) {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  const error = warehouseQuery.error ?? mapQuery.error;
  if (isApiError(error) && (error.kind === "not-found" || error.kind === "forbidden")) {
    return (
      <Panel>
        <NotFoundState backHref={`${base}/warehouses`} backLabel="All warehouses" />
      </Panel>
    );
  }

  const warehouse = warehouseQuery.data;

  // The banner and the shelves fail apart, each with its own message.
  return (
    <>
      {warehouseQuery.isError ? (
        <Panel>
          <ErrorState error={warehouseQuery.error} onRetry={() => warehouseQuery.refetch()} />
        </Panel>
      ) : warehouse ? (
        <WarehouseBanner warehouse={warehouse} base={base} map={mapQuery.data} />
      ) : (
        <WarehouseBannerSkeleton />
      )}
      {mapQuery.isError ? (
        <Panel>
          <ErrorState error={mapQuery.error} onRetry={() => mapQuery.refetch()} />
        </Panel>
      ) : mapQuery.data ? (
        <>
          <WarehouseNeeds map={mapQuery.data} base={base} />
          <ZoneShelves map={mapQuery.data} base={base} />
        </>
      ) : (
        <ZoneShelvesSkeleton />
      )}
    </>
  );
}

function DetailsSkeleton() {
  return (
    <>
      <WarehouseBannerSkeleton />
      <ZoneShelvesSkeleton />
    </>
  );
}
