"use client";

import { Clock, Tags } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { isMissingRoute } from "@/lib/apiError";
import { useAllCompanies } from "../../subscriptions/services/subscriptions.service.hooks";
import type { TPlatformPlan } from "../plans.types";
import { usePlatformPlans, useUpdatePlan } from "../services/plans.service.hooks";
import { LimitsDialog, type TLimitField, type TLimitValues } from "./LimitsDialog";
import { PlanComparison } from "./PlanComparison";

const planFields: TLimitField[] = [
  { name: "monthlyPrice", label: "Price each month (BDT)", min: 0, isMoney: true },
  { name: "maxWarehouses", label: "Warehouses", min: 1 },
  { name: "maxUsers", label: "People", min: 1 },
];

export function PlansSection() {
  const plans = usePlatformPlans();
  const companies = useAllCompanies();
  const update = useUpdatePlan();
  const [editing, setEditing] = useState<TPlatformPlan | null>(null);
  const activePlans = plans.data?.filter((plan) => plan.isActive) ?? [];

  if (isMissingRoute(plans.error)) {
    return (
      <EmptyState
        className="shadow-card"
        icon={Clock}
        title="Plans are not available yet"
        description="Prices and limits will show here once the server supports them."
      />
    );
  }

  if (plans.isError || companies.isError) {
    return (
      <ErrorState
        className="shadow-card"
        error={plans.error ?? companies.error}
        onRetry={() => {
          void plans.refetch();
          void companies.refetch();
        }}
      />
    );
  }

  function close() {
    // Closing mid-save would lose the answer, a failure included.
    if (update.isPending) return;
    update.reset();
    setEditing(null);
  }

  function save(values: TLimitValues) {
    if (!editing) return;
    const change = {
      monthlyPrice: values.monthlyPrice.toFixed(2),
      maxWarehouses: values.maxWarehouses,
      maxUsers: values.maxUsers,
    };
    update.mutate(
      { id: editing.id, change },
      {
        onSuccess: () => {
          toast.success(`${editing.name} plan saved`);
          setEditing(null);
        },
      },
    );
  }

  return (
    <SmoothResizeWrapper>
      <CustomSuspense
        isLoading={plans.isPending || companies.isPending}
        fallback={<ComparisonSkeleton />}
      >
        <NoResultFoundWrapper
          data={activePlans}
          fallback={<EmptyState className="shadow-card" icon={Tags} title="No plan is on sale" />}
        >
          <PlanComparison
            plans={activePlans}
            companies={companies.companies}
            onChange={setEditing}
          />
        </NoResultFoundWrapper>
      </CustomSuspense>
      <LimitsDialog
        open={editing !== null}
        title={`Change ${editing?.name ?? "plan"}`}
        description="New limits apply to every company on this plan."
        fields={planFields}
        values={
          editing
            ? {
                monthlyPrice: Number(editing.monthlyPrice),
                maxWarehouses: editing.maxWarehouses,
                maxUsers: editing.maxUsers,
              }
            : {}
        }
        saveLabel={`Save ${editing?.name ?? "plan"}`}
        error={update.error?.message}
        onSave={save}
        isSaving={update.isPending}
        onClose={close}
      />
    </SmoothResizeWrapper>
  );
}

// The pink top, the road and the four rows, as they will appear.
function ComparisonSkeleton() {
  return (
    <div className="overflow-hidden rounded-md bg-canvas shadow-card" aria-busy="true">
      <Skeleton className="h-43 rounded-none" />
      <div className="road h-5.5" />
      <div className="flex flex-col gap-3 px-3 pt-4 pb-5 md:px-7">
        <Skeleton className="h-9" />
        <Skeleton className="h-16" />
        <Skeleton className="h-8" />
        <Skeleton className="h-10" />
      </div>
    </div>
  );
}
