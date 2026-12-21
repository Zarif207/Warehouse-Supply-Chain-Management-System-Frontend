"use client";

import { Suspense, use } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ReorderPlannerSection } from "./sections/ReorderPlannerSection";

type TReorderPlannerHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ReorderPlannerHomeLayout(props: TReorderPlannerHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<PlannerSkeleton />}>
      <PlannerContent params={params} />
    </Suspense>
  );
}

function PlannerContent(props: TReorderPlannerHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);

  return <ReorderPlannerSection companySlug={companySlug} />;
}

function PlannerSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
