import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { countShelves, countUsedShelves } from "./warehouse-structure";
import { WarehousesSection } from "./sections/WarehousesSection";
import { demoWarehouses } from "./warehouses.demo";

type TWarehousesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function WarehousesHomeLayout(props: TWarehousesHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Warehouses" description={describeTotals()} />
      <Suspense fallback={<WarehousesSkeleton />}>
        <WarehousesContent params={params} />
      </Suspense>
    </div>
  );
}

async function WarehousesContent(props: TWarehousesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const { planUsage } = placeholderSession;
  const base = `/workspace/${companySlug}`;

  // Only the owner creates and manages warehouses (PRD roles table). The backend enforces this too.
  if (placeholderSession.role !== "owner") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  return (
    <WarehousesSection
      initialWarehouses={demoWarehouses}
      base={base}
      planName={planUsage.planName}
      warehousesLimit={planUsage.warehousesLimit}
    />
  );
}

function describeTotals() {
  const zones = demoWarehouses.flatMap((warehouse) => warehouse.zones);
  const total = countShelves(zones).total;
  const used = countUsedShelves(zones);
  const share = total === 0 ? 0 : Math.round((used / total) * 100);
  return `${demoWarehouses.length} warehouses · ${total} shelves · ${share}% of shelves in use`;
}

function WarehousesSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
      <Skeleton className="h-56 w-full" />
      <Skeleton className="h-56 w-full" />
      <Skeleton className="h-56 w-full" />
    </div>
  );
}
