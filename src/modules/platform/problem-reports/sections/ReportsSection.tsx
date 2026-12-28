"use client";

import { Clock } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { isMissingRoute } from "@/lib/apiError";
import { formatDayMonth } from "@/lib/formatDate";
import { setUrlParam } from "@/lib/urlFilters";
import { reportStatusLabels } from "../report-status";
import { reportStatuses, type TProblemReport, type TReportStatus } from "../problem-reports.types";
import { useReports } from "../services/problem-reports.service.hooks";
import { ReportPicture } from "./ReportPicture";

const columns: Record<TReportStatus, { title: string; empty: string }> = {
  OPEN: { title: "Waiting for you", empty: "Nothing waits for you." },
  IN_PROGRESS: { title: "In progress", empty: "Nothing is in progress." },
  ANSWERED: { title: "Answered", empty: "No answered reports." },
  CLOSED: { title: "Solved", empty: "Nothing solved yet." },
};

// Solved reports show only through their own filter.
const boardStatuses: TReportStatus[] = ["OPEN", "IN_PROGRESS", "ANSWERED"];

export function ReportsSection() {
  const searchParams = useSearchParams();
  const selected = reportStatuses.find((status) => status === searchParams.get("status"));
  // One list per state: each column counts and pages on its own, and a filter needs no new read.
  const queries: Record<TReportStatus, TReportsQuery> = {
    OPEN: useReports({ status: "OPEN" }),
    IN_PROGRESS: useReports({ status: "IN_PROGRESS" }),
    ANSWERED: useReports({ status: "ANSWERED" }),
    CLOSED: useReports({ status: "CLOSED" }),
  };
  const counts = reportStatuses.map((status) => countOf(queries[status]));
  const total = counts.every((count) => count !== undefined)
    ? counts.reduce((sum, count) => sum + count, 0)
    : undefined;
  const failed = reportStatuses
    .map((status) => queries[status])
    .filter((query) => query.isError && !query.data);
  const failure = failed[0]?.error;
  const shown = selected ? [selected] : boardStatuses;

  if (isMissingRoute(failure)) {
    return (
      <Panel className="border-0 shadow-card">
        <EmptyState
          icon={Clock}
          title="Problem reports are not available yet"
          description="Reports from companies will show here once the server supports them."
        />
      </Panel>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Panel className="flex flex-wrap gap-2 border-0 px-5 py-3.5 shadow-card">
        <FilterButton status="all" label="All" count={total} isActive={!selected} />
        {reportStatuses.map((status, index) => (
          <FilterButton
            key={status}
            status={status}
            label={reportStatusLabels[status]}
            count={counts[index]}
            isActive={selected === status}
          />
        ))}
      </Panel>
      {failure ? (
        <Panel className="border-0 shadow-card">
          <ErrorState error={failure} onRetry={() => failed.forEach((query) => query.refetch())} />
        </Panel>
      ) : (
        <div className={cn("grid gap-4", !selected && "lg:grid-cols-3")}>
          {shown.map((status) => (
            <ReportColumn
              key={status}
              status={status}
              query={queries[status]}
              isWide={Boolean(selected)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

type TReportsQuery = ReturnType<typeof useReports>;

function countOf(query: TReportsQuery) {
  const last = query.data?.pages.at(-1);
  if (!last) return undefined;
  return last.meta?.total ?? query.data?.pages.flatMap((page) => page.data).length;
}

type TFilterButtonProps = {
  status: "all" | TReportStatus;
  label: string;
  count?: number;
  isActive: boolean;
};

function FilterButton(props: TFilterButtonProps) {
  const { status, label, count, isActive } = props;
  return (
    <BaseButton
      size="sm"
      variant="secondary"
      aria-pressed={isActive}
      className={cn(
        "h-8 border-hairline px-3.5 text-caption-sm",
        isActive &&
          "border-primary-soft bg-primary-soft font-semibold text-primary-text hover:bg-primary-soft",
      )}
      onClick={() => setUrlParam("status", status, "all")}
    >
      {label} {count}
    </BaseButton>
  );
}

type TReportColumnProps = {
  status: TReportStatus;
  query: TReportsQuery;
  // Alone on the page: its cards sit side by side.
  isWide: boolean;
};

function ReportColumn(props: TReportColumnProps) {
  const { status, query, isWide } = props;
  const { title, empty } = columns[status];
  const reports = query.data?.pages.flatMap((page) => page.data) ?? [];
  const count = countOf(query);
  const listClassName = cn("grid content-start gap-3.5", isWide && "md:grid-cols-2 xl:grid-cols-3");

  return (
    <Panel className="flex flex-col gap-3.5 border-0 p-5 shadow-card lg:min-h-140">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="text-caption-sm text-muted">{count}</span>
      </div>
      <SmoothResizeWrapper>
        <CustomSuspense isLoading={query.isPending} fallback={<ReportCardSkeleton />}>
          <NoResultFoundWrapper
            data={reports}
            fallback={<p className="text-caption-sm text-muted">{empty}</p>}
          >
            <ul className={listClassName}>
              {reports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      </SmoothResizeWrapper>
      <InfiniteScrollFooter
        shown={reports.length}
        total={count ?? 0}
        onLoadMore={() => {
          if (!query.isFetchingNextPage) void query.fetchNextPage();
        }}
      />
    </Panel>
  );
}

function ReportCard(props: { report: TProblemReport }) {
  const { report } = props;
  const isWaiting = report.status === "OPEN";
  const text = report.message ?? report.replies.at(-1)?.body;
  return (
    <li className="h-fit overflow-hidden rounded-md shadow-card">
      <ReportPicture report={report} />
      <div className="px-4 pt-3.5 pb-4">
        <h3 className="text-title-md break-words">{report.subject}</h3>
        <p className="text-caption-sm text-muted">
          {report.reportedBy.name}, {report.company.name}, {formatDayMonth(report.createdAt)}
        </p>
        {text ? <p className="mt-2 line-clamp-3 text-body-sm break-words">{text}</p> : null}
        <div className="mt-3 flex justify-end">
          <BaseButton
            asChild
            size="sm"
            variant={isWaiting ? "primary" : "secondary"}
            className={cn(
              "h-8 px-3.5 text-caption-sm",
              isWaiting ? "font-semibold" : "border-hairline",
            )}
          >
            <Link href={`/platform/problem-reports/${report.id}`}>
              {isWaiting ? "Answer" : "Open report"}
            </Link>
          </BaseButton>
        </div>
      </div>
    </li>
  );
}

export function ReportCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-md shadow-card" aria-hidden="true">
      <Skeleton className="h-44 rounded-none" />
      <div className="flex flex-col gap-2 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-8 w-24 self-end rounded-full" />
      </div>
    </div>
  );
}
