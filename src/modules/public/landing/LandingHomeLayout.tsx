import { PublicFrame } from "@/components/PublicFrame";
import { demoPublicPlans, trialDays } from "@/modules/shared/plans/plans.demo";
import { ChecklistSection } from "./sections/ChecklistSection";
import { DashboardPreviewSection } from "./sections/DashboardPreviewSection";
import { HeroSection } from "./sections/HeroSection";
import { PhoneSection } from "./sections/PhoneSection";
import { PlatformSection } from "./sections/PlatformSection";
import { PricingTeaserSection } from "./sections/PricingTeaserSection";
import { RulesSection } from "./sections/RulesSection";
import { UseCasesSection } from "./sections/UseCasesSection";
import { WorkflowSection } from "./sections/WorkflowSection";

export function LandingHomeLayout() {
  return (
    <PublicFrame>
      <HeroSection trialDays={trialDays} />
      <DashboardPreviewSection />
      <WorkflowSection />
      <UseCasesSection />
      <RulesSection />
      <ChecklistSection />
      <PhoneSection />
      <PlatformSection />
      <PricingTeaserSection plans={demoPublicPlans} trialDays={trialDays} />
    </PublicFrame>
  );
}
