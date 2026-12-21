"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PlanCards } from "@/modules/shared/plans/PlanCards";
import { toPublicPlans } from "@/modules/shared/plans/plans-copy";
import { usePlans } from "@/modules/shared/plans/services/plans.service.hooks";
import { Heading } from "@/modules/shared/site/Heading";
import { SiteButton } from "@/modules/shared/site/SiteButton";

type TPricingTeaserSectionProps = {
  trialDays: number;
};

const trialPoints = ["Every feature", "Demo data or your own"];

export function PricingTeaserSection(props: TPricingTeaserSectionProps) {
  const { trialDays } = props;
  const plansQuery = usePlans();

  return (
    <section aria-labelledby="pricing-heading" className="border-t border-hairline py-24">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <Heading
          id="pricing-heading"
          eyebrow="Get started"
          lead={`Every plan starts with a ${trialDays}-day free trial`}
          align="center"
        >
          Simple pricing. <span className="site-mark">No surprises.</span>
        </Heading>

        <div className="mt-12 flex flex-col items-center gap-8 rounded-lg bg-surface-soft p-8 md:flex-row md:justify-between">
          <Image src="/website/pricing.svg" alt="" width={170} height={140} unoptimized />
          <p className="flex flex-col">
            <span className="text-caption text-site-strong">Free trial</span>
            <span className="text-section">{trialDays} days</span>
            <span className="text-body-sm text-muted">on every plan</span>
          </p>
          <ul className="flex flex-col gap-2">
            {trialPoints.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <Check className="size-5 text-site" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <SiteButton href="/register-company">Start free trial</SiteButton>
        </div>

        <div className="mt-10">
          {plansQuery.data ? (
            <PlanCards plans={toPublicPlans(plansQuery.data)} ctaHref="/register-company" />
          ) : plansQuery.isError ? (
            <div role="alert" className="flex flex-col items-center gap-3 text-muted">
              <p>The plans could not be loaded.</p>
              <Button variant="secondary" onClick={() => plansQuery.refetch()}>
                Try again
              </Button>
            </div>
          ) : (
            <Skeleton className="h-96 w-full" />
          )}
        </div>
        <p className="mt-8 text-center">
          <Link href="/pricing" className="font-semibold text-site-strong">
            Compare all features →
          </Link>
        </p>
      </div>
    </section>
  );
}
