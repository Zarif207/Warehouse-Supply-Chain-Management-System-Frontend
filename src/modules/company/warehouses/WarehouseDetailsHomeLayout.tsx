"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { WarehouseStructureSection } from "./sections/WarehouseStructureSection";
import { getDemoWarehouse } from "./warehouses.demo";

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

  // The owner works in every warehouse; a manager only in assigned ones. Staff use the map instead.
  if (role === "staff") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  const warehouse = getDemoWarehouse(warehouseId);
  if (!warehouse) notFound();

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
          description={`${warehouse.address}, ${warehouse.city}. Manager: ${warehouse.managers.join(", ") || "none yet"}.`}
        />
      </div>
      <WarehouseStructureSection initialZones={warehouse.zones} />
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
