"use client";

import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { ServiceBanner } from "./sections/ServiceBanner";
import { ServiceList } from "./sections/ServiceList";
import { SettingsCard } from "./sections/SettingsCard";
import { useHealth } from "./services/system-health.service.hooks";

export function SystemHomeLayout() {
  const health = useHealth();
  // After a failed check the last answers are old, so they are not shown as current.
  const checks = health.isError ? [] : (health.data ?? []);
  return (
    <div className="flex flex-col gap-4">
      {health.isError ? (
        <Panel className="border-0 shadow-card">
          <ErrorState error={health.error} onRetry={() => health.refetch()} />
        </Panel>
      ) : (
        <CustomSuspense
          isLoading={health.isPending}
          fallback={<Skeleton className="h-68 rounded-md" />}
        >
          {/* With no services the list below says so. */}
          <NoResultFoundWrapper data={checks} fallback={<></>}>
            <ServiceBanner
              checks={checks}
              isChecking={health.isFetching}
              onCheck={() => health.refetch()}
            />
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        <SettingsCard />
        <ServiceList checks={checks} isLoading={health.isPending} isFailed={health.isError} />
      </div>
    </div>
  );
}
