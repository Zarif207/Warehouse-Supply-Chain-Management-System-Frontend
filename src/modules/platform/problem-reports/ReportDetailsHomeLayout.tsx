"use client";

import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { ReportConversation } from "./sections/ReportConversation";
import { ReportFacts } from "./sections/ReportFacts";
import { useReport } from "./services/problem-reports.service.hooks";

type TReportDetailsHomeLayoutProps = {
  params: Promise<{ reportId: string }>;
};

export function ReportDetailsHomeLayout(props: TReportDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

function DetailsContent(props: TReportDetailsHomeLayoutProps) {
  const { params } = props;
  const { reportId } = use(params);
  const reportQuery = useReport(reportId);
  const report = reportQuery.data;

  if (!report) {
    const error = reportQuery.error;
    if (!error) return <DetailsSkeleton />;
    if (isApiError(error) && error.kind === "not-found") notFound();
    return (
      <Panel className="border-0 shadow-card">
        <ErrorState error={error} onRetry={() => reportQuery.refetch()} />
      </Panel>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={report.subject}
        description={`${report.company.name}, reported by ${report.reportedBy.name}`}
        actions={
          <BaseButton asChild size="sm" variant="secondary" className="border-hairline">
            <Link href="/platform/problem-reports">All reports</Link>
          </BaseButton>
        }
      />
      <div className="grid gap-4 lg:grid-cols-9">
        <ReportConversation report={report} />
        <ReportFacts report={report} />
      </div>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-28 w-full rounded-md" />
      <div className="grid gap-4 lg:grid-cols-9">
        <Panel className="flex flex-col gap-3.5 border-0 p-5 shadow-card lg:col-span-5">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-16 w-4/5 rounded-md" />
          <Skeleton className="mt-auto h-23 rounded-md" />
          <Skeleton className="h-10 w-56 self-end rounded-full" />
        </Panel>
        <div className="flex flex-col gap-4 lg:col-span-4">
          <Skeleton className="h-72 rounded-md" />
          <Skeleton className="h-72 rounded-md" />
        </div>
      </div>
    </div>
  );
}
