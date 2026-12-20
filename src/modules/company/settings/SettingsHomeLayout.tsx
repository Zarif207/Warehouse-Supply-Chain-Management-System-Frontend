"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoPublicPlans } from "@/modules/shared/plans/plans.demo";
import { ApprovalLimitsSection } from "./sections/ApprovalLimitsSection";
import { CompanyDetailsSection } from "./sections/CompanyDetailsSection";
import { CurrentPlanSection } from "./sections/CurrentPlanSection";
import { ExpiryAlertsSection } from "./sections/ExpiryAlertsSection";
import { SettingsNav } from "./sections/SettingsNav";
import {
  demoApprovalLimits,
  demoCompanyDetails,
  demoExpiringSoonDays,
  demoSubscription,
} from "./settings.demo";

type TSettingsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function SettingsHomeLayout(props: TSettingsHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        description={`${demoCompanyDetails.name} · only the owner can change these`}
      />
      <Suspense fallback={<SettingsSkeleton />}>
        <SettingsContent params={params} />
      </Suspense>
    </div>
  );
}

function SettingsContent(props: TSettingsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const base = `/workspace/${companySlug}`;

  // Company settings belong to the owner (PRD roles table). The backend enforces this too.
  if (role !== "owner") {
    return <AccessDenied backHref={`${base}/dashboard`} />;
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-4">
      <SettingsNav base={base} current="settings" />
      <div className="flex min-w-0 flex-col gap-6 lg:col-span-3">
        <CompanyDetailsSection initialDetails={demoCompanyDetails} />
        <ApprovalLimitsSection managers={demoApprovalLimits} employeesHref={`${base}/employees`} />
        <ExpiryAlertsSection initialDays={demoExpiringSoonDays} />
        <CurrentPlanSection
          subscription={demoSubscription}
          plan={demoPublicPlans.find((item) => item.id === demoSubscription.planId)}
          subscriptionHref={`${base}/settings/subscription`}
        />
      </div>
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-4" aria-hidden="true">
      <Skeleton className="h-60 w-full" />
      <div className="flex flex-col gap-6 lg:col-span-3">
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-60 w-full" />
      </div>
    </div>
  );
}
