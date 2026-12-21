"use client";

import { BellRing, ChevronRight } from "lucide-react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { alertKindLabels } from "../alerts.types";
import { useAlerts } from "../services/alerts.service.hooks";

type TAlertsSectionProps = { companySlug: string; isStaff: boolean };

export function AlertsSection(props: TAlertsSectionProps) {
  const { companySlug, isStaff } = props;
  const alertsQuery = useAlerts();
  const base = `/workspace/${companySlug}`;

  // Alerts are for the owner and the manager (PRD roles table).
  if (isStaff) return <AccessDenied backHref={`${base}/dashboard`} />;
  if (alertsQuery.isPending) return <Skeleton className="h-96 w-full" aria-busy="true" />;
  if (alertsQuery.isError) {
    const error = alertsQuery.error;
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`${base}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => alertsQuery.refetch()} />;
  }

  const pages = alertsQuery.data.pages;
  const alerts = pages.flatMap((page) => page.data);
  const total = pages[pages.length - 1].meta?.total ?? alerts.length;
  if (alerts.length === 0) {
    return (
      <div className="rounded-md border border-hairline bg-canvas">
        <EmptyState icon={BellRing} title="No alerts" description="Nothing needs your attention." />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col divide-y divide-hairline-soft rounded-md border border-hairline bg-canvas">
        {alerts.map((alert, index) => (
          <li key={`${alert.linkPath}-${index}`}>
            <Link
              href={`${base}${alert.linkPath}`}
              prefetch={false}
              className="flex items-center gap-4 p-4 hover:bg-surface-soft"
            >
              <Badge variant={alert.kind === "BATCH_EXPIRING" ? "outline" : "error"}>
                {alertKindLabels[alert.kind]}
              </Badge>
              <span className="min-w-0 flex-1 text-body-sm">{alert.title}</span>
              <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <InfiniteScrollFooter
        shown={alerts.length}
        total={total}
        onLoadMore={() => {
          if (!alertsQuery.isFetchingNextPage) void alertsQuery.fetchNextPage();
        }}
      />
    </div>
  );
}
