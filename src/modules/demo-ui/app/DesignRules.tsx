import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";
import { CompareHomeLayout } from "../compare/CompareHomeLayout";
import { DataHomeLayout } from "../data/DataHomeLayout";
import { FeedbackHomeLayout } from "../feedback/FeedbackHomeLayout";
import { FormsHomeLayout } from "../forms/FormsHomeLayout";
import { FoundationsHomeLayout } from "../foundations/FoundationsHomeLayout";
import { HierarchyHomeLayout } from "../hierarchy/HierarchyHomeLayout";
import { InteractionHomeLayout } from "../interaction/InteractionHomeLayout";
import { NavigationHomeLayout } from "../navigation/NavigationHomeLayout";
import { OverlaysHomeLayout } from "../overlays/OverlaysHomeLayout";
import { ProfileDemoHomeLayout } from "../profile/ProfileDemoHomeLayout";
import { SkillsDemoHomeLayout } from "../skills/SkillsDemoHomeLayout";

// The background of the look, by category. Closed until someone asks for it.
export function DesignRules() {
  return (
    <>
      <CompareHomeLayout />
      <FoundationsHomeLayout />
      <HierarchyHomeLayout />
      <NavigationHomeLayout />
      <DataHomeLayout />
      <FormsHomeLayout />
      <OverlaysHomeLayout />
      <FeedbackHomeLayout />
      <InteractionHomeLayout />
      <QueryProvider>
        <ProfileDemoHomeLayout />
      </QueryProvider>
      <section id="skills" className="flex scroll-mt-24 flex-col gap-6">
        <SkillsDemoHomeLayout />
      </section>
    </>
  );
}
