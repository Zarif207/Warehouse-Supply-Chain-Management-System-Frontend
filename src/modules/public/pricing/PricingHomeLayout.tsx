import { PublicFrame } from "@/components/PublicFrame";
import { PlanCards } from "@/modules/shared/plans/PlanCards";
import { demoPublicPlans, trialDays } from "@/modules/shared/plans/plans.demo";
import { CompareSection } from "./sections/CompareSection";
import { PlanFinderSection } from "./sections/PlanFinderSection";
import { PricingFaqSection } from "./sections/PricingFaqSection";
import { PricingHeroSection } from "./sections/PricingHeroSection";

export function PricingHomeLayout() {
  return (
    <PublicFrame>
      <PricingHeroSection trialDays={trialDays} />
      <section aria-label="Plans" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <PlanCards plans={demoPublicPlans} ctaHref="/register-company" />
      </section>
      <PlanFinderSection plans={demoPublicPlans} />
      <CompareSection plans={demoPublicPlans} />
      <PricingFaqSection />
      <p className="border-t border-hairline px-4 py-6 text-center text-body-sm text-muted">
        Prices include VAT. Payments run in test mode.
      </p>
    </PublicFrame>
  );
}
