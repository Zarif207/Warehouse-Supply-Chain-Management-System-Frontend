import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { demoProducts } from "@/modules/company/products/products.demo";
import { demoMovements, demoWarehouseNames } from "../inventory.demo";
import { StockMovementsSection } from "./sections/StockMovementsSection";

type TStockMovementsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function StockMovementsHomeLayout(props: TStockMovementsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<MovementsSkeleton />}>
      <MovementsContent params={params} />
    </Suspense>
  );
}

async function MovementsContent(props: TStockMovementsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const productNames = Object.fromEntries(
    demoProducts.map((product) => [product.id, product.name]),
  );

  return (
    <StockMovementsSection
      companySlug={companySlug}
      movements={[...demoMovements].sort((a, b) => b.at.localeCompare(a.at))}
      productNames={productNames}
      warehouses={demoWarehouseNames}
    />
  );
}

function MovementsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
