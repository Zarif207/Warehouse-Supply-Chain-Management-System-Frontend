"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoProducts, demoQuarantine } from "./products.demo";
import { ProductsSection } from "./sections/ProductsSection";
import { ProductsSummary } from "./sections/ProductsSummary";

export function ProductsHomeLayout() {
  const { role } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Products"
        description={`${demoProducts.length} products in your warehouses`}
      />
      <ProductsSummary
        onHand={demoProducts.reduce((sum, product) => sum + product.onHand, 0)}
        reserved={demoProducts.reduce((sum, product) => sum + product.reserved, 0)}
        quarantine={demoQuarantine}
      />
      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsSection initialProducts={demoProducts} canChangeStatus={role === "owner"} />
      </Suspense>
    </div>
  );
}

function ProductsSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
