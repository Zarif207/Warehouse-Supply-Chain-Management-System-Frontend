"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { WarehouseMapSection } from "./sections/WarehouseMapSection";
import { useWarehouseMap } from "./services/warehouses.service.hooks";

type TWarehouseMapHomeLayoutProps = {
  params: Promise<{ companySlug: string; warehouseId: string }>;
};

export function WarehouseMapHomeLayout(props: TWarehouseMapHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<MapSkeleton />}>
      <MapContent params={params} />
    </Suspense>
  );
}

function MapContent(props: TWarehouseMapHomeLayoutProps) {
  const { params } = props;
  const { companySlug, warehouseId } = use(params);
  const base = `/workspace/${companySlug}`;
  const mapQuery = useWarehouseMap(warehouseId);

  if (mapQuery.isError) {
    const error = mapQuery.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => mapQuery.refetch()} />;
  }
  if (!mapQuery.data) return <MapSkeleton />;
  const { warehouse } = mapQuery.data;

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
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-12 w-full max-w-md" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
