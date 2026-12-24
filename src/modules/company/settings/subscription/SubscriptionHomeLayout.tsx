"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { SettingsNav } from "../sections/SettingsNav";
import { SubscriptionSection } from "./sections/SubscriptionSection";
import { usePlans } from "@/modules/shared/plans/services/plans.service.hooks";
import { useSubscription } from "./services/subscription.service.hooks";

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
  const isOwner = role === "owner";
  const subscriptionQuery = useSubscription(isOwner);
  const plansQuery = usePlans(isOwner);

  if (!isOwner) return <AccessDenied backHref={`${base}/dashboard`} />;
  const error = subscriptionQuery.error ?? plansQuery.error;
  if (error) {
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return (
      <ErrorState
        message={error.message}
        onRetry={() => {
          void subscriptionQuery.refetch();
          void plansQuery.refetch();
        }}
      />
    );
  }

  const subscription = subscriptionQuery.data;
  const plans = plansQuery.data;
  if (!subscription || !plans) return <SubscriptionSkeleton />;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-4">
      <SettingsNav base={base} current="subscription" />
      <div className="min-w-0 lg:col-span-3">
        <SubscriptionSection subscription={subscription} plans={plans} />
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
