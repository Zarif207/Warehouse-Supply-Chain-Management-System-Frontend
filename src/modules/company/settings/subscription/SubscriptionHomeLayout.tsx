import { Suspense } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { placeholderSession } from "@/modules/company/workspace-shell/workspace-session";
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

async function SubscriptionContent(props: TSubscriptionHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = await params;
  const base = `/workspace/${companySlug}`;

  // Only the owner changes the plan (PRD roles table). The backend enforces this too.
  if (placeholderSession.role !== "owner") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-4">
      <SettingsNav base={base} current="subscription" />
      <div className="min-w-0 lg:col-span-3">
        <SubscriptionSection
          initialSubscription={demoSubscription}
          plans={demoPublicPlans}
          usage={placeholderSession.planUsage}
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
