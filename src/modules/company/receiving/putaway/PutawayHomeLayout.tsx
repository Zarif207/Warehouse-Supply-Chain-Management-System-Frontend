"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoPutawayTasks, putawayToday } from "./putaway.demo";
import { PutawaySection } from "./sections/PutawaySection";

export function PutawayHomeLayout() {
  // Owner, manager and staff all put goods away, so there is no role check on this page.
  const { userName } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Putaway"
        description="Move good pieces from the dock to a shelf. They can be sold only after that."
      />
      <Suspense fallback={<PutawaySkeleton />}>
        <PutawaySection initialTasks={demoPutawayTasks} today={putawayToday} userName={userName} />
      </Suspense>
    </div>
  );
}

function PutawaySkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}
