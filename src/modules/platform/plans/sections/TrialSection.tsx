"use client";

import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllCompanies } from "../../subscriptions/services/subscriptions.service.hooks";
import { countOnTrial } from "../../subscriptions/subscription-counts";
import { usePlatformSettings } from "../services/plans.service.hooks";

export function TrialSection() {
  const settings = usePlatformSettings();
  const companies = useAllCompanies();
  const onTrial = countOnTrial(companies.companies);
  const days = settings.data?.trialDays;

  return (
    <section className="rounded-md bg-canvas px-5 py-4.5 shadow-card md:px-7">
      <h2 className="mb-3.5 text-lg font-semibold">Free trial</h2>
      <SmoothResizeWrapper>
        {settings.isError ? (
          <ErrorState error={settings.error} onRetry={() => settings.refetch()} />
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CustomSuspense
              isLoading={settings.isPending || companies.isPending}
              fallback={<Skeleton className="h-5 w-full max-w-md" />}
            >
              <p>
                Every new company starts with{" "}
                <b className="font-semibold">
                  {days} {days === 1 ? "day" : "days"}
                </b>{" "}
                free. {/* The companies' own error is shown by the plans card above. */}
                <ShowIf condition={!companies.isError}>
                  <span className="text-caption-sm text-muted">
                    {onTrial} {onTrial === 1 ? "company is" : "companies are"} on it now.
                  </span>
                </ShowIf>
              </p>
            </CustomSuspense>
            <BaseButton
              asChild
              variant="secondary"
              size="sm"
              className="ml-auto h-9.5 border-hairline px-5"
            >
              <Link href="/platform/system">Change trial length</Link>
            </BaseButton>
          </div>
        )}
      </SmoothResizeWrapper>
    </section>
  );
}
