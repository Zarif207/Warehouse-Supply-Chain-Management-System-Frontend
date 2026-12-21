import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { PortalOrdersSection } from "./sections/PortalOrdersSection";

export function PortalOrdersHomeLayout() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Purchase orders" description="Orders the selected company sent to you." />
      <Suspense fallback={<OrdersSkeleton />}>
        <PortalOrdersSection />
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
