import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { demoCompanies } from "./companies.demo";
import { demoHealth } from "../system-health/system-health.demo";
import { SystemHealthCard } from "../system-health/SystemHealthCard";
import { CompaniesSection } from "./sections/CompaniesSection";
import { CompaniesSummary } from "./sections/CompaniesSummary";
import { PlanBreakdownCard } from "./sections/PlanBreakdownCard";

// Demo only: problem reports have no feature yet.
const demoOpenProblemReports = 3;

export function CompaniesHomeLayout() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Companies"
        description="Every company on StockFlow. You manage plans and limits; you never see or change their stock or orders."
      />
      <CompaniesSummary companies={demoCompanies} openProblemReports={demoOpenProblemReports} />
      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Suspense fallback={<CompaniesSkeleton />}>
          <CompaniesSection initialCompanies={demoCompanies} />
        </Suspense>
        <div className="flex flex-col gap-6">
          <PlanBreakdownCard companies={demoCompanies} />
          <SystemHealthCard checks={demoHealth} />
        </div>
      </div>
    </div>
  );
}

function CompaniesSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
