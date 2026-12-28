import { PlansSection } from "./sections/PlansSection";
import { TrialSection } from "./sections/TrialSection";

export function PlansHomeLayout() {
  return (
    <div className="flex flex-col gap-4">
      <PlansSection />
      <TrialSection />
    </div>
  );
}
