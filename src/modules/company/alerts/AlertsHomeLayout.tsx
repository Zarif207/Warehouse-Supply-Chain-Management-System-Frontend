"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { env } from "@/configs/env_config";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { AlertsSection } from "./sections/AlertsSection";

export function AlertsHomeLayout() {
  const { role, activeCompany } = useWorkspaceSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Alerts"
        description={
          env.apiMocks
            ? "Sample data · what needs your attention, by urgency."
            : "What needs your attention, by urgency."
        }
      />
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <AlertsSection companySlug={activeCompany.slug} isStaff={role === "staff"} />
      </Suspense>
    </div>
  );
}
