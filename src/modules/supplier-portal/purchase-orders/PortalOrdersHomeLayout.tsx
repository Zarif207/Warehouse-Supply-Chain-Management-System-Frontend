import { Suspense } from "react";
import { PageBody } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { OrderRowsSkeleton } from "./sections/PortalOrderRow";
import { PortalOrdersSection } from "./sections/PortalOrdersSection";

export function PortalOrdersHomeLayout() {
  return (
    <PageBody>
      {/* The chips and the search read the URL. */}
      <Suspense
        fallback={
          <>
            <Skeleton className="h-40 w-full rounded-md" />
            <OrderRowsSkeleton />
          </>
        }
      >
        <PortalOrdersSection />
      </Suspense>
    </PageBody>
  );
}
