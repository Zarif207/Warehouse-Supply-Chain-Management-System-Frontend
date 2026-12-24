"use client";

import { ErrorState } from "@/components/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { PlanCards } from "@/modules/shared/plans/PlanCards";
import { toPublicPlans } from "@/modules/shared/plans/plans-copy";
import { usePlans } from "@/modules/shared/plans/services/plans.service.hooks";
import { CompareSection } from "./CompareSection";
import { PlanFinderSection } from "./PlanFinderSection";

// The plan cards, the finder and the comparison all read the same `GET /plans` answer.
export function PricingPlansArea() {
  const plansQuery = usePlans();

  if (plansQuery.isError) {
    return (
      <section aria-label="Plans" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <ErrorState message={plansQuery.error.message} onRetry={() => plansQuery.refetch()} />
      </section>
    );
  }
  if (!plansQuery.data) {
    return (
      <section aria-label="Plans" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <Skeleton className="h-96 w-full" />
      </section>
    );
  }

  const plans = toPublicPlans(plansQuery.data);
  // The finder and the comparison need a small plan and a big one to compare.
  const canCompare = plans.length >= 2;

  return (
    <>
      <section aria-label="Plans" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <PlanCards plans={plans} ctaHref="/register-company" />
      </section>
      {canCompare && <PlanFinderSection plans={plans} />}
      {canCompare && <CompareSection plans={plans} />}
    </>
  );
}
