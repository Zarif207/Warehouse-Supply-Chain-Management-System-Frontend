"use client";

import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import type { TCompany } from "../../companies/companies.types";
import { usePlatformPlans } from "../../plans/services/plans.service.hooks";
import { countPaying } from "../subscription-counts";

export function PayingCard(props: { companies: TCompany[] }) {
  const { companies } = props;
  // Only for the plan names. The total beside them does not depend on this read.
  const plans = usePlatformPlans();
  const perPlan = (plans.data ?? [])
    .filter((plan) => plan.isActive)
    .map((plan) => `${plan.name} ${countPaying(companies, plan.id)}`)
    .join(", ");

  return (
    <section className="rounded-md bg-canvas p-5 shadow-card">
      <h2 className="mb-3.5 text-lg font-semibold">Paying companies</h2>
      <p className="flex flex-wrap items-baseline gap-x-1.5">
        <span className="text-5xl leading-none font-bold tabular-nums">
          {countPaying(companies)}
        </span>
        <span className="text-caption-sm text-muted">{perPlan}</span>
      </p>
      <div className="mt-3 flex justify-end">
        <BaseButton asChild variant="secondary" size="sm" className="h-9.5 border-hairline px-5">
          <Link href="/platform/plans">See plans</Link>
        </BaseButton>
      </div>
    </section>
  );
}
