"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { ReportsSection } from "./sections/ReportsSection";

export function ProblemReportsHomeLayout() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Problem reports"
        description="Reports from every company. You see only what is in the report, never the company's stock or orders."
      />
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <ReportsSection />
      </Suspense>
    </div>
  );
}
