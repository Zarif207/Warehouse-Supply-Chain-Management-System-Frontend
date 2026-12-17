import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { demoPackOrders, demoPickItems, demoPickWarehouse } from "./picking.demo";
import { PickAndPackSection } from "./sections/PickAndPackSection";

type TPickingHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function PickingHomeLayout(props: TPickingHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<PickingSkeleton />}>
      <PickingContent params={params} />
    </Suspense>
  );
}

async function PickingContent(props: TPickingHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;

  // Staff, manager and owner all pick and pack, so there is no access check here.
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Pick and pack"
        description={`${demoPickItems.length} shelves, listed in shelf order · ${demoPickWarehouse}`}
        actions={
          <Button variant="secondary" asChild>
            <Link href={`/workspace/${companySlug}/dispatch`}>Go to deliveries</Link>
          </Button>
        }
      />
      <PickAndPackSection initialItems={demoPickItems} initialOrders={demoPackOrders} />
    </div>
  );
}

function PickingSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-1/2" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
