import { PublicFrame } from "@/components/PublicFrame";
import { trialDays } from "@/modules/shared/plans/plans-copy";
import { ChecklistSection } from "./sections/ChecklistSection";
import { DemoSection } from "./sections/DemoSection";
import { HeroSection } from "./sections/HeroSection";
import { JourneySection } from "./sections/JourneySection";
import { PhoneSection } from "./sections/PhoneSection";
import { PlatformSection } from "./sections/PlatformSection";
import { PricingTeaserSection } from "./sections/PricingTeaserSection";
import { RulesSection } from "./sections/RulesSection";
import { ShowcaseSection } from "./sections/ShowcaseSection";
import { UseCasesSection } from "./sections/UseCasesSection";

export function LandingHomeLayout() {
  return (
    <PublicFrame>
      <HeroSection trialDays={trialDays} />
      <ShowcaseSection />
      <JourneySection />
      <DemoSection />
      <UseCasesSection />
      <RulesSection />
      <ChecklistSection />
      <PhoneSection />
      <PlatformSection />
      <PricingTeaserSection trialDays={trialDays} />
    </PublicFrame>
  );
}
