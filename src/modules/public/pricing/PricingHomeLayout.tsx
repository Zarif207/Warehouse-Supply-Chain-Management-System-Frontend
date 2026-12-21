import { PublicFrame } from "@/components/PublicFrame";
import { trialDays } from "@/modules/shared/plans/plans-copy";
import { PricingFaqSection } from "./sections/PricingFaqSection";
import { PricingHeroSection } from "./sections/PricingHeroSection";
import { PricingPlansArea } from "./sections/PricingPlansArea";

export function PricingHomeLayout() {
  return (
    <PublicFrame>
      <PricingHeroSection trialDays={trialDays} />
      <PricingPlansArea />
      <PricingFaqSection />
      <p className="border-t border-hairline px-4 py-6 text-center text-body-sm text-muted">
        Prices include VAT. Payments run in test mode.
      </p>
    </PublicFrame>
  );
}
