"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { TasksSection } from "./sections/TasksSection";

export function TasksHomeLayout() {
  const { activeCompany } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="My tasks" description="Your open jobs, grouped by what you do." />
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <TasksSection base={`/workspace/${activeCompany.slug}`} />
      </Suspense>
    </div>
  );
}
