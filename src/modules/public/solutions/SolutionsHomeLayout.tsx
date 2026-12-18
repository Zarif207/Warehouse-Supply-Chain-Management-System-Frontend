import { PublicFrame } from "@/components/PublicFrame";
import { SolutionsHeroSection } from "./sections/SolutionsHeroSection";
import {
  demoFmcgSolution,
  demoSolutionTabs,
  demoSolutionsCta,
  demoSolutionsSizeCards,
} from "@/modules/shared/solutions/solutions.demo";
import { SolutionsDetailSection } from "./sections/SolutionsDetailsSection";
import { SolutionsSizeSection } from "./sections/SolutionsSizeSection";
import { SolutionsCtaSection } from "./sections/SolutionsCtaSection";

export function SolutionsHomeLayout() {
  return (
    <PublicFrame>
      <SolutionsHeroSection tabs={demoSolutionTabs} />
      <SolutionsDetailSection solution={demoFmcgSolution} />
      <SolutionsSizeSection cards={demoSolutionsSizeCards} />
      <SolutionsCtaSection {...demoSolutionsCta} />
    </PublicFrame>
  );
}
