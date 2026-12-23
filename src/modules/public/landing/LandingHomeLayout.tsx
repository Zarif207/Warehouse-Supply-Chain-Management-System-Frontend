import { EngineeredForGrowthSection } from "@/modules/public/landing/sections/EngineeredForGrowthSection";
import { EverywhereSection } from "@/modules/public/landing/sections/EverywhereSection";
import { FingertipsSection } from "@/modules/public/landing/sections/FingertipsSection";
import { HeroSection } from "@/modules/public/landing/sections/HeroSection";
import { OnePlatformSection } from "@/modules/public/landing/sections/OnePlatformSection";
import { PricingSection } from "@/modules/public/landing/sections/PricingSection";
import { RealWarehousesSection } from "@/modules/public/landing/sections/RealWarehousesSection";
import { SeeItWorkSection } from "@/modules/public/landing/sections/SeeItWorkSection";
import { SupplyChainSection } from "@/modules/public/landing/sections/SupplyChainSection";
import { YourRulesSection } from "@/modules/public/landing/sections/YourRulesSection";

export function LandingHomeLayout() {
  return (
    <>
      <HeroSection />
      <EngineeredForGrowthSection />
      <SupplyChainSection />
      <SeeItWorkSection />
      <RealWarehousesSection />
      <YourRulesSection />
      <FingertipsSection />
      <EverywhereSection />
      <OnePlatformSection />
      <PricingSection />
    </>
  );
}
