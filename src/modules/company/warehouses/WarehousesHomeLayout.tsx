import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { WarehousesSection } from "./sections/WarehousesSection";
import { demoWarehouses } from "./warehouses.demo";

type TWarehousesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function WarehousesHomeLayout(props: TWarehousesHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Warehouses"
        description="Every warehouse of your company, with its zones, racks and shelves."
      />
      <Suspense fallback={<WarehousesSkeleton />}>
        <WarehousesContent params={params} />
      </Suspense>
    </div>
  );
}

async function WarehousesContent(props: TWarehousesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const base = `/workspace/${companySlug}`;

  // Only the owner creates and manages warehouses (PRD roles table). The backend enforces this too.
  if (placeholderSession.role !== "owner") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  return <WarehousesSection initialWarehouses={demoWarehouses} base={base} />;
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
