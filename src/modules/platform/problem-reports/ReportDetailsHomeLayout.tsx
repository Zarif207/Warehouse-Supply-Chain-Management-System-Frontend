"use client";

import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { ReportConversation } from "./sections/ReportConversation";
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

  if (reportQuery.isError) {
    const error = reportQuery.error;
    if (isApiError(error) && error.kind === "not-found") notFound();
    return <ErrorState message={error.message} onRetry={() => reportQuery.refetch()} />;
  }
  if (!reportQuery.data) return <DetailsSkeleton />;
  const report = reportQuery.data;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Link
          href="/platform/problem-reports"
          className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All problem reports
        </Link>
        <PageHeader
          title={report.subject}
          description={`${report.company.name} · reported by ${report.reportedBy.name} on the page ${report.pagePath}`}
        />
      </div>
      <ReportConversation report={report} />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
