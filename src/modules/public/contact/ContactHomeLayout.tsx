import { PublicFrame } from "@/components/PublicFrame";
import { DemoSection } from "./sections/DemoSection";
import { OtherPathsSection } from "./sections/OtherPathsSection";

export function ContactHomeLayout() {
  return (
    <PublicFrame>
      <DemoSection />
      <OtherPathsSection />
    </PublicFrame>
  );
}
