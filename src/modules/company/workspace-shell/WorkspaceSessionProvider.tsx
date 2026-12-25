"use client";

import { CirclePause } from "lucide-react";
import { notFound, useParams } from "next/navigation";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { StateFrame, StateIcon } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { getHomeRoute } from "@/modules/shared/session/home-route";
import {
  useMe,
  useSignOut,
  useSwitchCompany,
} from "@/modules/shared/session/services/session.service.hooks";
import { buildWorkspaceSession, type TWorkspaceSession } from "./session-mapper";

const WorkspaceSessionContext = createContext<TWorkspaceSession | null>(null);

// The company workspace session. Only available below `WorkspaceSessionProvider`, which renders its
// children once `/me` is loaded and the URL slug matches the active company.
export function useWorkspaceSession() {
  const session = useContext(WorkspaceSessionContext);
  if (!session) throw new Error("useWorkspaceSession must be used inside WorkspaceSessionProvider");
  return session;
}

// The frame is there at once; only names and rows are missing.
export function SessionSkeleton() {
  return (
    <div className="flex min-h-svh bg-surface-soft" aria-busy="true" aria-label="Loading workspace">
      <div className="hidden w-19 shrink-0 bg-ink md:block" />
      <div className="hidden w-53 shrink-0 border-r border-hairline bg-canvas xl:block" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="h-16 shrink-0 border-b border-hairline bg-canvas" />
        <div className="flex flex-col gap-5 px-4 py-5 sm:px-8">
          <Skeleton className="h-28 w-full rounded-md" />
          <Skeleton className="h-80 w-full rounded-md" />
        </div>
      </div>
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
  const signOut = useSignOut();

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
    return <ErrorState className="min-h-svh" error={me.error} onRetry={() => me.refetch()} />;
  }

  if (me.data.memberships.length === 0) {
    const home = getHomeRoute(me.data);
    return (
      <AccessDenied
        className="min-h-svh"
        title="No company workspace"
        message="Your account does not work for a company yet."
        backHref={home}
        backLabel={home.startsWith("/register-company") ? "Create your company" : "Go to your home"}
      />
    );
  }

  if (!membership) notFound();
  if (needsSwitch || switcher.isPending) return <SessionSkeleton />;
  if (switcher.isError) {
    return (
      <ErrorState className="min-h-svh" error={switcher.error} onRetry={() => switcher.reset()} />
    );
  }

  if (membership.company.status === "SUSPENDED") {
    return (
      <StateFrame
        className="min-h-svh"
        role="status"
        mark={<StateIcon icon={CirclePause} />}
        title="This company is paused"
        description="The platform has paused this company, so its workspace is closed. Contact StockFlow support."
        action={
          <BaseButton variant="secondary" onClick={() => signOut.mutate()}>
            Log out
          </BaseButton>
        }
      />
    );
  }

  return (
    <WorkspaceSessionContext.Provider value={buildWorkspaceSession(me.data, membership)}>
      {children}
    </WorkspaceSessionContext.Provider>
  );
}
