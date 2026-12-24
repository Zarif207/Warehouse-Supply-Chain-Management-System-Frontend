"use client";

import { Suspense, use } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { ReportsSection } from "./sections/ReportsSection";
import { useReports } from "./services/reports.service.hooks";

type TReportsHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

export function ReportsHomeLayout(props: TReportsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<ReportsSkeleton />}>
      <ReportsContent params={params} />
    </Suspense>
  );
}

function ReportsContent(props: TReportsHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { role } = useWorkspaceSession();
  const base = `/workspace/${companySlug}`;
  // Owner and managers read reports; staff do not. The backend enforces this too.
  const isStaff = role === "staff";
  const reportsQuery = useReports(!isStaff);

  if (isStaff) return <AccessDenied backHref={`${base}/dashboard`} />;
  if (reportsQuery.isPending) return <ReportsSkeleton />;
  if (reportsQuery.isError) {
    const error = reportsQuery.error;
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => reportsQuery.refetch()} />;
  }

  return <ReportsSection data={reportsQuery.data} base={base} />;
}

function ReportsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <PageHeader title="Reports" description="Stock value, shop dues and losses." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-32 w-full" />
        ))}
      </div>
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
