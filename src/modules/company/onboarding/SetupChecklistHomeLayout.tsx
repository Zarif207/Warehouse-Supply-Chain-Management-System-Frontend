"use client";

import { PageBody, Panel } from "@/components/Panel";
import { PageHeader } from "@/components/PageHeader";
import { formatDate } from "@/lib/formatDate";
import { useSubscription } from "@/modules/company/settings/subscription/services/subscription.service.hooks";
import { WarehouseArt } from "@/modules/company/dashboard/art/WarehouseArt";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { SetupChecklist } from "./sections/SetupChecklist";
import { useSetupProgress } from "./services/setup-progress.service.hooks";

// Screen 3.3, at /dashboard while the owner's setup is not finished.
export function SetupChecklistHomeLayout() {
  const { activeCompany, userName, role } = useWorkspaceSession();
  const subscription = useSubscription(role === "owner").data;
  const trialEnd = subscription?.status === "TRIAL" ? subscription.trialEndsAt : null;
  const progress = useSetupProgress();
  const base = `/workspace/${activeCompany.slug}`;

  return (
    <PageBody>
      <PageHeader
        title={`Welcome to StockFlow, ${userName.split(" ")[0]}`}
        description={`${activeCompany.name} is ready.${
          trialEnd ? ` Your free trial runs until ${formatDate(trialEnd)}.` : ""
        }`}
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
          <div className="bg-primary text-on-primary">
            <div className="flex items-end justify-between gap-3 px-5 pt-5">
              <div className="pb-3">
                <p className="font-semibold">Setup progress</p>
                <p className="text-display-xl">
                  {progress.isLoading ? "Loading" : `${progress.doneCount} of ${progress.total}`}
                </p>
              </div>
              <WarehouseArt name={activeCompany.name} goods={[]} className="w-32" />
            </div>
            <div className="road h-4" />
          </div>
        </Panel>
      </div>
    </PageBody>
  );
}
