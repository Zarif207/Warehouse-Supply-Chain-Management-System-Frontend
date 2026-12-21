"use client";

import { Suspense, use } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { InventorySection } from "./sections/InventorySection";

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

function InventoryContent(props: TInventoryHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);

  return <InventorySection companySlug={companySlug} />;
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
