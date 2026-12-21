"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ProductsSection } from "./sections/ProductsSection";

export function ProductsHomeLayout() {
  const { role } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Products" description="Everything you buy and sell, counted in pieces" />
      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsSection canChangeStatus={role === "owner"} />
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
