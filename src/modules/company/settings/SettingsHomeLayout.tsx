"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useMembers } from "@/modules/company/employees/services/employees.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ApprovalLimitsSection } from "./sections/ApprovalLimitsSection";
import { ChatBubbleSection } from "./sections/ChatBubbleSection";
import { CompanyDetailsSection } from "./sections/CompanyDetailsSection";
import { CurrentPlanSection } from "./sections/CurrentPlanSection";
import { ExpiryAlertsSection } from "./sections/ExpiryAlertsSection";
import { SettingsNav } from "./sections/SettingsNav";
import { useCompanySettings } from "./services/settings.service.hooks";
import { useSubscription } from "./subscription/services/subscription.service.hooks";

type TSettingsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function SettingsHomeLayout(props: TSettingsHomeLayoutProps) {
  const { params } = props;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Settings" description="Only the owner can change these." />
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
  const isOwner = role === "owner";
  const settingsQuery = useCompanySettings(isOwner);
  const subscriptionQuery = useSubscription(isOwner);
  const managersQuery = useMembers({ q: "", role: "MANAGER", status: "ACTIVE" }, isOwner);

  if (!isOwner) return <AccessDenied backHref={`${base}/dashboard`} />;
  const error = settingsQuery.error ?? subscriptionQuery.error;
  if (error) {
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return (
      <ErrorState
        message={error.message}
        onRetry={() => {
          void settingsQuery.refetch();
          void subscriptionQuery.refetch();
        }}
      />
    );
  }

  const settings = settingsQuery.data;
  const subscription = subscriptionQuery.data;
  if (!settings || !subscription) return <SettingsSkeleton />;
  const managers = managersQuery.data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-4">
      <SettingsNav base={base} current="settings" />
      <div className="flex min-w-0 flex-col gap-6 lg:col-span-3">
        <CompanyDetailsSection key={settings.updatedAt} settings={settings} />
        <ApprovalLimitsSection managers={managers} employeesHref={`${base}/employees`} />
        <ExpiryAlertsSection
          key={`days-${settings.expiringSoonDays}`}
          savedDays={settings.expiringSoonDays}
        />
        <ChatBubbleSection />
        <CurrentPlanSection
          subscription={subscription}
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
