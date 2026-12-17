import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { demoArrivals } from "./receiving.demo";
import { ReceivingSection } from "./sections/ReceivingSection";

export function ReceivingHomeLayout() {
  // Owner, manager and staff all receive goods, so there is no role check on this page.
  return (
    <div className="flex flex-col gap-8">
      <Suspense fallback={<ReceivingSkeleton />}>
        <ReceivingSection initialArrivals={demoArrivals} />
      </Suspense>
    </div>
  );
}

// The header sits in the section because its counts change when a receipt is confirmed. This
// skeleton keeps the same shape while the section loads.
function ReceivingSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <PageHeader title="Receiving" description="Check every delivery before it reaches a shelf." />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
