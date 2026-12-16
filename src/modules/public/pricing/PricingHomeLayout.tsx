import { PublicFrame } from "@/components/PublicFrame";
import { PlanCards } from "@/modules/shared/plans/PlanCards";
import { demoPublicPlans, trialDays } from "@/modules/shared/plans/plans.demo";
import { PricingFaqSection } from "./sections/PricingFaqSection";

export function PricingHomeLayout() {
  return (
    <PublicFrame>
      <section
        aria-labelledby="pricing-title"
        className="mx-auto w-full max-w-6xl px-4 pt-16 pb-20 sm:px-6"
      >
        <div className="flex max-w-2xl flex-col gap-3">
          <h1 id="pricing-title" className="text-display-xl">
            Pricing
          </h1>
          <p className="text-body-md text-muted">
            Start with a {trialDays}-day free trial. Both plans include every feature; they differ
            in the number of warehouses and users.
          </p>
        </div>
        <div className="mt-12">
          <PlanCards plans={demoPublicPlans} trialDays={trialDays} ctaHref="/register-company" />
        </div>
      </section>
      <PricingFaqSection trialDays={trialDays} />
    </PublicFrame>
  );
}
