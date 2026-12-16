import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
import { demoProducts } from "./products.demo";
import { ProductsSection } from "./sections/ProductsSection";

export function ProductsHomeLayout() {
  const { role } = placeholderSession;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Products"
        description="Everything you buy and sell, with prices, stock and batch settings."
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
