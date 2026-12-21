"use client";

import type { ReactNode } from "react";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { SidebarNavSkeleton } from "@/components/navigation/SidebarNavSkeleton";
import { PlanUsageCard } from "./PlanUsageCard";
import { WorkspaceNav } from "./WorkspaceNav";
import { WorkspaceTopbar } from "./WorkspaceTopbar";
import { useSubscription } from "../settings/subscription/services/subscription.service.hooks";
import { toPlanUsage } from "./plan-usage";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

type TWorkspaceShellProps = {
  children: ReactNode;
};

export function WorkspaceShell(props: TWorkspaceShellProps) {
  const { children } = props;
  const { userName, role, permissions, companies } = useWorkspaceSession();
  const subscriptionQuery = useSubscription(role === "owner");
  const planUsage = subscriptionQuery.data ? toPlanUsage(subscriptionQuery.data) : null;

  return (
    <div className="flex min-h-svh bg-surface-soft">
      <aside className="sticky top-0 hidden h-svh w-62 shrink-0 flex-col border-r border-hairline bg-canvas lg:flex">
        <div className="flex h-16 shrink-0 items-center px-5">
          <Logo />
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-4">
          <Suspense fallback={<SidebarNavSkeleton />}>
            <WorkspaceNav role={role} permissions={permissions} />
          </Suspense>
        </div>
        {role === "owner" && planUsage && (
          <div className="shrink-0 p-3">
            <PlanUsageCard usage={planUsage} />
          </div>
        )}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <WorkspaceTopbar
          userName={userName}
          role={role}
          permissions={permissions}
          companies={companies}
        />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
