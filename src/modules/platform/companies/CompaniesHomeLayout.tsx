"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { usePlatformPlans } from "../plans/services/plans.service.hooks";
import { CompaniesSection } from "./sections/CompaniesSection";

export function CompaniesHomeLayout() {
  const plans = usePlatformPlans();
  return (
    <div className="flex flex-col gap-5">
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <CompaniesSection plans={plans.data} />
      </Suspense>
    </div>
  );
}
