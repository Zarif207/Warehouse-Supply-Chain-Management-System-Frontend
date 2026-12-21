"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { AlertsSection } from "./sections/AlertsSection";

export function AlertsHomeLayout() {
  const { role, activeCompany } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Alerts"
        description="Late deliveries and batches that expire soon or have expired."
      />
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <AlertsSection companySlug={activeCompany.slug} isStaff={role === "staff"} />
      </Suspense>
    </div>
  );
}
