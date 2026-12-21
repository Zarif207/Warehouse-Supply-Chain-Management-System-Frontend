"use client";

import { Suspense, use } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { BatchesSection } from "./sections/BatchesSection";

type TBatchesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function BatchesHomeLayout(props: TBatchesHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<BatchesSkeleton />}>
      <BatchesContent params={params} />
    </Suspense>
  );
}

function BatchesContent(props: TBatchesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);

  return <BatchesSection companySlug={companySlug} />;
}

function BatchesSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
