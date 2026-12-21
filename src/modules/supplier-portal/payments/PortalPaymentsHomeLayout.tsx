"use client";

import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { usePortalCompany } from "../portal-company";
import { usePortalPayables } from "../services/portal.service.hooks";
import { PortalPaymentsSection } from "./sections/PortalPaymentsSection";

export function PortalPaymentsHomeLayout() {
  const { company } = usePortalCompany();
  const payablesQuery = usePortalPayables();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Payments"
        description="The company pays only for good pieces, minus debit notes and payments already made."
      />
      {payablesQuery.isPending ? (
        <Skeleton className="h-96 w-full" />
      ) : payablesQuery.isError ? (
        <ErrorState message={payablesQuery.error.message} onRetry={() => payablesQuery.refetch()} />
      ) : (
        <PortalPaymentsSection payables={payablesQuery.data} companyName={company.name} />
      )}
    </div>
  );
}
