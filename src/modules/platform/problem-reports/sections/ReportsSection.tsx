"use client";

import { SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { reportStatusLabels, reportStatusVariants } from "../report-status";
import { reportStatuses, type TReportFilters } from "../problem-reports.types";
import { useReports } from "../services/problem-reports.service.hooks";

function toFilters(searchParams: URLSearchParams): TReportFilters {
  const status = searchParams.get("status");
  return { status: reportStatuses.find((item) => item === status) ?? "all" };
}

export function ReportsSection() {
  const searchParams = useSearchParams();
  const filters = toFilters(searchParams);
  const reportsQuery = useReports(filters);

  const reports = reportsQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = reportsQuery.data?.pages.at(-1)?.meta?.total ?? reports.length;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="sm:w-56">
        <Select
          aria-label="Filter by status"
          value={filters.status}
          onChange={(event) => setUrlParam("status", event.target.value, "all")}
        >
          <option value="all">All statuses</option>
          {reportStatuses.map((status) => (
            <option key={status} value={status}>
              {reportStatusLabels[status]}
            </option>
          ))}
        </Select>
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {reportsQuery.isPending ? (
          <Skeleton className="h-72 w-full" />
        ) : reportsQuery.isError ? (
          <ErrorState message={reportsQuery.error.message} onRetry={() => reportsQuery.refetch()} />
        ) : reports.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No reports match your filter"
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filter
              </Button>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Page</TableHead>
                <TableHead>Sent</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <Link
                        href={`/platform/problem-reports/${report.id}`}
                        className="text-title-sm hover:underline"
                      >
                        {report.subject}
                      </Link>
                      <span className="text-body-sm text-muted">by {report.reportedBy.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{report.company.name}</TableCell>
                  <TableCell className="whitespace-nowrap">{report.pagePath}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {formatDate(report.createdAt)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={reportStatusVariants[report.status]}>
                      {reportStatusLabels[report.status]}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        <InfiniteScrollFooter
          shown={reports.length}
          total={total}
          onLoadMore={() => {
            if (!reportsQuery.isFetchingNextPage) void reportsQuery.fetchNextPage();
          }}
        />
      </div>
    </div>
  );
}
