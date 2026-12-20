import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { demoProducts } from "@/modules/company/products/products.demo";
import { InventorySection } from "./sections/InventorySection";
import {
  demoQuarantineRows,
  demoStockRows,
  demoWarehouseNames,
  inventoryToday,
} from "./inventory.demo";

type TInventoryHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function InventoryHomeLayout(props: TInventoryHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<InventorySkeleton />}>
      <InventoryContent params={params} />
    </Suspense>
  );
}

async function InventoryContent(props: TInventoryHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;

  return (
    <InventorySection
      companySlug={companySlug}
      products={demoProducts.filter((product) => product.status === "active")}
      stockRows={demoStockRows}
      quarantineRows={demoQuarantineRows}
      warehouses={demoWarehouseNames}
      today={inventoryToday}
    />
  );
}

function InventorySkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
