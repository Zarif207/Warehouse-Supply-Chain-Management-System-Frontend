"use client";

import { CreditCard } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllCompanies } from "../services/subscriptions.service.hooks";
import { TrialBoard } from "./TrialBoard";

export function SubscriptionsSection() {
  const { companies, isPending, isError, error, refetch } = useAllCompanies();

  if (isError) {
    return <ErrorState className="shadow-card" error={error} onRetry={() => refetch()} />;
  }

  return (
    <SmoothResizeWrapper>
      <CustomSuspense isLoading={isPending} fallback={<BoardSkeleton />}>
        <NoResultFoundWrapper
          data={companies}
          fallback={
            <EmptyState
              className="shadow-card"
              icon={CreditCard}
              title="No company has signed up yet"
              description="Trials and paying companies will show here."
            />
          }
        >
          <TrialBoard companies={companies} />
        </NoResultFoundWrapper>
      </CustomSuspense>
    </SmoothResizeWrapper>
  );
}

// The calendar beside the ending list and the paying card, as they will appear.
function BoardSkeleton() {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-9" aria-busy="true">
      <div className="flex flex-col gap-3.5 rounded-md bg-canvas p-5 shadow-card lg:col-span-5">
        <Skeleton className="h-8 w-40" />
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 35 }, (_, index) => (
            <Skeleton key={index} className="h-11 sm:h-15.5" />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:col-span-4">
        <div className="flex flex-col gap-4 rounded-md bg-canvas p-5 shadow-card">
          <Skeleton className="h-11 w-48" />
          <Skeleton className="h-11" />
          <Skeleton className="h-11" />
          <Skeleton className="h-11" />
        </div>
        <div className="flex flex-col gap-3 rounded-md bg-canvas p-5 shadow-card">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-12 w-32" />
          <Skeleton className="h-9.5 w-28 self-end" />
        </div>
      </div>
    </div>
  );
}
