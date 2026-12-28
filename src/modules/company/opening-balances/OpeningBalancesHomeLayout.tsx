"use client";

import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { OpeningBalancesSection } from "./sections/OpeningBalancesSection";
import { useOpeningData } from "./services/opening-balances.service.hooks";

export function OpeningBalancesHomeLayout() {
  const { role, activeCompany } = useWorkspaceSession();
  const isStaff = role === "staff";
  const opening = useOpeningData(!isStaff);

  if (isStaff) {
    return <AccessDenied backHref={`/workspace/${activeCompany.slug}/dashboard`} />;
  }
  if (opening.isError) {
    return <ErrorState error={opening.error} onRetry={() => opening.refetch()} />;
  }
  return (
    <CustomSuspense isLoading={opening.isPending} fallback={<OpeningBalancesSkeleton />}>
      {opening.data ? (
        <OpeningBalancesSection companyName={activeCompany.name} data={opening.data} />
      ) : null}
    </CustomSuspense>
  );
}

// The header, the summary and the three lists, so nothing jumps when the data arrives.
function OpeningBalancesSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading opening stock">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-36 w-full" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    </div>
  );
}
