import { PublicFrame } from "@/components/PublicFrame";
import { AiSection } from "./sections/AiSection";
import { BinsStop } from "./sections/BinsStop";
import { LedgerStop } from "./sections/LedgerStop";
import { PickingStop } from "./sections/PickingStop";
import { ReceivingStop } from "./sections/ReceivingStop";
import { ReserveStop } from "./sections/ReserveStop";
import { TourCtaSection } from "./sections/TourCtaSection";
import { TourHeroSection } from "./sections/TourHeroSection";
import { TransferStop } from "./sections/TransferStop";

export function FeaturesHomeLayout() {
  return (
    <PublicFrame>
      <TourHeroSection />
      <ReceivingStop />
      <BinsStop />
      <ReserveStop />
      <PickingStop />
      <TransferStop />
      <LedgerStop />
      <AiSection />
      <TourCtaSection />
    </PublicFrame>
  );
}
