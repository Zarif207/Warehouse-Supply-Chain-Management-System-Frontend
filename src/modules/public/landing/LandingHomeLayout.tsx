import { Hero } from "@/components/Hero";
import { PublicFrame } from "@/components/PublicFrame";
import { trialDays } from "@/modules/shared/plans/plans.demo";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FinalCtaSection } from "./sections/FinalCtaSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { PricingTeaserSection } from "./sections/PricingTeaserSection";
import { RolesSection } from "./sections/RolesSection";

export function LandingHomeLayout() {
  return (
    <PublicFrame>
      <Hero trialDays={trialDays} />
      <FeaturesSection />
      <HowItWorksSection />
      <RolesSection />
      <PricingTeaserSection />
      <FinalCtaSection trialDays={trialDays} />
    </PublicFrame>
  );
}
