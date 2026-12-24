"use client";

import { notFound, useParams } from "next/navigation";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useMe, useSwitchCompany } from "@/modules/shared/session/services/session.service.hooks";
import { buildWorkspaceSession, type TWorkspaceSession } from "./session-mapper";

const WorkspaceSessionContext = createContext<TWorkspaceSession | null>(null);

// The company workspace session. Only available below `WorkspaceSessionProvider`, which renders its
// children once `/me` is loaded and the URL slug matches the active company.
export function useWorkspaceSession() {
  const session = useContext(WorkspaceSessionContext);
  if (!session) throw new Error("useWorkspaceSession must be used inside WorkspaceSessionProvider");
  return session;
}

export function SessionSkeleton() {
  return (
    <div className="flex flex-col gap-4 p-8" aria-busy="true" aria-label="Loading workspace">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

// Reads `/me`, then decides what the workspace may show:
// - a slug that matches no membership is not found and makes no business request;
// - a slug for another company the user belongs to switches the active company first;
// - a suspended company shows a blocked notice instead of business pages.
export function WorkspaceSessionProvider(props: { children: ReactNode }) {
  const { children } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const me = useMe();
  const switcher = useSwitchCompany();

  const membership = me.data?.memberships.find((item) => item.company.slug === companySlug);
  const needsSwitch =
    !!me.data && !!membership && membership.company.id !== me.data.activeCompanyId;

  const { mutate } = switcher;
  const targetId = membership?.company.id;
  useEffect(() => {
    if (needsSwitch && targetId) {
      mutate(targetId);
    }
  }, [needsSwitch, targetId, mutate]);

  if (me.isPending) return <SessionSkeleton />;
  if (me.isError) {
    // A 401 is already redirecting to /login; do not flash an error meanwhile.
    if (isApiError(me.error) && me.error.kind === "unauthenticated") return <SessionSkeleton />;
    return <ErrorState message="We could not load your session." onRetry={() => me.refetch()} />;
  }

  if (me.data.memberships.length === 0) {
    const home = me.data.user.isPlatformAdmin
      ? "/platform/dashboard"
      : me.data.supplierCompanies.length > 0
        ? "/portal/dashboard"
        : "/login";
    return (
      <AccessDenied
        title="No company workspace"
        message="Your account is not a member of any company workspace."
        backHref={home}
        backLabel="Go to your home"
      />
    );
  }

  if (!membership) notFound();
  if (needsSwitch || switcher.isPending) return <SessionSkeleton />;
  if (switcher.isError) {
    return <ErrorState message={switcher.error.message} onRetry={() => switcher.reset()} />;
  }

  if (membership.company.status === "SUSPENDED") {
    return (
      <ErrorState
        title="This company is suspended"
        message="The platform has suspended this company, so its workspace is not available. Contact StockFlow support."
      />
    );
  }

  return (
    <WorkspaceSessionContext.Provider value={buildWorkspaceSession(me.data, membership)}>
      {children}
    </WorkspaceSessionContext.Provider>
  );
}
