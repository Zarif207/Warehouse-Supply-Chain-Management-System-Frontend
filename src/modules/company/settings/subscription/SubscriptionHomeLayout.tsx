"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderPlanUsage } from "@/modules/company/workspace-shell/plan-usage.demo";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoPublicPlans } from "@/modules/shared/plans/plans.demo";
import { SettingsNav } from "../sections/SettingsNav";
import { demoSubscription } from "../settings.demo";
import { SubscriptionSection } from "./sections/SubscriptionSection";

type TSubscriptionHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function SubscriptionHomeLayout(props: TSubscriptionHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Subscription plan"
        description="Payment runs in test mode, so no real money is charged."
      />
      <Suspense fallback={<SubscriptionSkeleton />}>
        <SubscriptionContent params={params} />
      </Suspense>
    </div>
  );
}

function SubscriptionContent(props: TSubscriptionHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const base = `/workspace/${companySlug}`;

  // Only the owner changes the plan (PRD roles table). The backend enforces this too.
  if (role !== "owner") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-4">
      <SettingsNav base={base} current="subscription" />
      <div className="min-w-0 lg:col-span-3">
        <SubscriptionSection
          initialSubscription={demoSubscription}
          plans={demoPublicPlans}
          usage={placeholderPlanUsage}
        />
      </div>
    </div>
  );
}

function SubscriptionSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-4" aria-hidden="true">
      <Skeleton className="h-60 w-full" />
      <div className="flex flex-col gap-6 lg:col-span-3">
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    </div>
  );
}
