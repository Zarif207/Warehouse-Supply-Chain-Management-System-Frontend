"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { TransfersSection } from "./sections/TransfersSection";

export function TransfersHomeLayout() {
  const { role, activeCompany } = useWorkspaceSession();

  return (
    <Suspense fallback={<TransfersSkeleton />}>
      <TransfersSection
        companySlug={activeCompany.slug}
        // Owner and manager plan, send and cancel transfers. Staff count what arrives.
        canManage={role !== "staff"}
      />
    </Suspense>
  );
}

// The header sits in the section because its button opens the new transfer dialog. This skeleton
// keeps the same shape while the section loads.
function TransfersSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <PageHeader
        title="Transfers"
        description="Move stock between warehouses. Pieces in transit belong to neither warehouse until they are received."
      />
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
