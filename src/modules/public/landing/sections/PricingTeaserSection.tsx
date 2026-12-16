import { Check } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { PlanCards } from "@/modules/shared/plans/PlanCards";
import type { TPublicPlan } from "@/modules/shared/plans/plans.types";

type TPricingTeaserSectionProps = {
  plans: TPublicPlan[];
  trialDays: number;
};

const trialPoints = ["Every feature", "Demo data or your own", "No payment needed"];

export function PricingTeaserSection(props: TPricingTeaserSectionProps) {
  const { plans, trialDays } = props;

  return (
    <section aria-labelledby="pricing-heading" className="border-t border-hairline">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-caption text-primary-active">Get started</p>
            <h2 id="pricing-heading" className="text-display-lg">
              Simple pricing. No surprises.
            </h2>
          </div>
          <p className="text-body-md text-muted">
            Every plan starts with a {trialDays}-day free trial
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-6 rounded-md bg-ink p-6 text-canvas sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-caption text-primary-disabled">Free trial</span>
            <span className="text-display-lg">{trialDays} days</span>
            <span className="text-body-sm text-border-strong">on every plan</span>
          </div>
          <ul className="flex flex-col gap-2 text-body-md">
            {trialPoints.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <Check className="size-5 text-primary-disabled" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <Button asChild>
            <Link href="/register-company">Start free trial</Link>
          </Button>
        </div>

        <div className="mt-10">
          <PlanCards plans={plans} ctaHref="/register-company" />
        </div>
        <div className="mt-8">
          <Button asChild variant="tertiary" className="px-0">
            <Link href="/pricing">Compare all features →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
