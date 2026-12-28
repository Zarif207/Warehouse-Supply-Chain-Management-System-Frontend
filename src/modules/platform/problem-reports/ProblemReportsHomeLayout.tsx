"use client";

import { Suspense } from "react";
import { Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { ReportCardSkeleton, ReportsSection } from "./sections/ReportsSection";

export function ProblemReportsHomeLayout() {
  return (
    <div className="flex flex-col gap-4">
      <Suspense fallback={<BoardSkeleton />}>
        <ReportsSection />
      </Suspense>
    </div>
  );
}

function BoardSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Panel className="border-0 px-5 py-3.5 shadow-card">
        <Skeleton className="h-8 w-full max-w-md rounded-full" />
      </Panel>
      <div className="grid gap-4 lg:grid-cols-3">
        {[1, 2, 3].map((column) => (
          <Panel key={column} className="flex flex-col gap-3.5 border-0 p-5 shadow-card">
            <Skeleton className="h-6 w-32" />
            <ReportCardSkeleton />
          </Panel>
        ))}
      </div>
    </div>
  );
}
