import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { demoPortalCompanies, demoPortalOrders } from "../portal.demo";
import { PortalOrdersSection } from "./sections/PortalOrdersSection";

export function PortalOrdersHomeLayout() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Purchase orders"
        description="Orders sent to you. Orders of each company are shown separately."
      />
      <Suspense fallback={<OrdersSkeleton />}>
        <PortalOrdersSection orders={demoPortalOrders} companies={demoPortalCompanies} />
      </Suspense>
    </div>
  );
}

function OrdersSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
