"use client";

import { Suspense } from "react";
import { PageBody } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { TasksSection } from "./sections/TasksSection";

export function TasksHomeLayout() {
  const { activeCompany } = useWorkspaceSession();

  return (
    <PageBody>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <TasksSection base={`/workspace/${activeCompany.slug}`} />
      </Suspense>
    </PageBody>
  );
}
