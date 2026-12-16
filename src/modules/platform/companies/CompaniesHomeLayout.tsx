import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { demoCompanies } from "./companies.demo";
import { CompaniesSection } from "./sections/CompaniesSection";

export function CompaniesHomeLayout() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Companies"
        description="Every company on StockFlow. You can suspend or activate a workspace, but you never see its stock or orders."
      />
      <Suspense fallback={<CompaniesSkeleton />}>
        <CompaniesSection initialCompanies={demoCompanies} />
      </Suspense>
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
