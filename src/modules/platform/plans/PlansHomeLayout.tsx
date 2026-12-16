import { PageHeader } from "@/components/PageHeader";
import { demoCompanies } from "../companies/companies.demo";
import { demoAiQuestionsPerDay, demoPlans, trialDays } from "./plans.demo";
import type { TPlanId } from "./plans.types";
import { PlansSection } from "./sections/PlansSection";

export function PlansHomeLayout() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Plans"
        description="The prices and limits every company sees on the landing page and in its settings."
      />
      <PlansSection
        initialPlans={demoPlans}
        initialAiQuestionsPerDay={demoAiQuestionsPerDay}
        trialDays={trialDays}
        companiesPerPlan={countCompaniesPerPlan()}
      />
    </div>
  );
}

function countCompaniesPerPlan(): Record<TPlanId, number> {
  const counts: Record<TPlanId, number> = { starter: 0, business: 0 };
  for (const company of demoCompanies) {
    if (company.plan !== "trial") counts[company.plan] += 1;
  }
  return counts;
}
