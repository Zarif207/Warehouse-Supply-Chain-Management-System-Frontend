"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { stockCountsDescription } from "./stock-count-status";
import { StockCountsSection } from "./sections/StockCountsSection";

export function StockCountsHomeLayout() {
  const { role, activeCompany } = useWorkspaceSession();

  return (
    <Suspense fallback={<StockCountsSkeleton />}>
      <StockCountsSection
        companySlug={activeCompany.slug}
        // Owner and manager start counts and decide the differences. Staff only count.
        canManage={role !== "staff"}
      />
    </Suspense>
  );
}

function StockCountsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <PageHeader title="Stock counts" description={stockCountsDescription} />
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
