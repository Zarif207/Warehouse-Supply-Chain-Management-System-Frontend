"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PageBody, Panel } from "@/components/Panel";
import { PageHeader } from "@/components/PageHeader";
import { BaseImage } from "@/components/reusable-components/images/BaseImage";
import { Skeleton } from "@/components/ui/skeleton";
import { getStartSegment } from "@/modules/company/workspace-shell/workspace-nav";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { SetupChecklist } from "./sections/SetupChecklist";
import { useSetupProgress } from "./services/setup-progress.service.hooks";

// Screen 3.3, at /dashboard while the owner's setup is not finished. Everyone else, and the owner
// afterwards, moves on to their start page until the dashboards are built.
export function SetupChecklistHomeLayout() {
  const router = useRouter();
  const { activeCompany, role, userName } = useWorkspaceSession();
  const progress = useSetupProgress({ isFresh: true });
  const base = `/workspace/${activeCompany.slug}`;

  const moveTo =
    role !== "owner"
      ? `${base}/${getStartSegment(role)}`
      : progress.isFinished
        ? `${base}/purchase-orders`
        : null;

  useEffect(() => {
    if (moveTo) router.replace(moveTo);
  }, [moveTo, router]);

  if (moveTo) {
    return (
      <PageBody>
        <Skeleton className="h-28 rounded-md" />
      </PageBody>
    );
  }

  return (
    <PageBody>
      <PageHeader
        title={`Welcome to StockFlow, ${userName.split(" ")[0]}`}
        description={`${activeCompany.name} is ready.`}
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SetupChecklist base={base} {...progress} />
        </div>
        <Panel className="flex flex-col justify-between gap-4 overflow-hidden">
          <div className="flex flex-col gap-2 px-6 pt-6">
            <h2 className="text-title-md">Your first day</h2>
            <p className="text-body-sm text-muted">
              Add one supplier and ten products. That is enough to place a real order.
            </p>
          </div>
          <BaseImage
            src="/website/stock-check.svg"
            alt=""
            sizes="(min-width: 1024px) 33vw, 100vw"
            unoptimized
            className="aspect-4/3 w-full bg-transparent"
            imageClassName="object-contain object-bottom"
          />
        </Panel>
      </div>
    </PageBody>
  );
}
