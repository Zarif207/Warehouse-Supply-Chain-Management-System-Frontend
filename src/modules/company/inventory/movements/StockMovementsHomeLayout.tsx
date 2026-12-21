"use client";

import { Suspense, use } from "react";
import { Skeleton } from "@/components/ui/skeleton";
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

function MovementsContent(props: TStockMovementsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);

  return <StockMovementsSection companySlug={companySlug} />;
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
