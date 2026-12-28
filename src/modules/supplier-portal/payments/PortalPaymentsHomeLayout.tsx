"use client";

import { AutoLoadMore } from "@/components/AutoLoadMore";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { usePortalCompany } from "../portal-company";
import { usePortalDashboard, usePortalOrderPages } from "../services/portal.service.hooks";
import { PortalPaymentsSection } from "./sections/PortalPaymentsSection";

export function PortalPaymentsHomeLayout() {
  const { company } = usePortalCompany();
  const dashboard = usePortalDashboard();
  const pages = usePortalOrderPages({ search: "" });
  const orders = pages.data?.pages.flatMap((page) => page.data) ?? [];
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Money owed" description={`What ${company.name} still has to pay you`} />
      {dashboard.isPending || pages.isPending ? (
        <Skeleton className="h-96 w-full" />
      ) : dashboard.isError || (pages.isError && !pages.data) ? (
        <Panel>
          <ErrorState
            error={dashboard.error ?? pages.error}
            onRetry={() => {
              void dashboard.refetch();
              void pages.refetch();
            }}
          />
        </Panel>
      ) : (
        <>
          <PortalPaymentsSection
            due={dashboard.data.due}
            companyName={company.name}
            orders={orders}
            complete={!pages.hasNextPage && !pages.isFetchNextPageError}
          />
          <AutoLoadMore
            hasMore={pages.hasNextPage}
            isLoading={pages.isFetchingNextPage}
            isFailed={pages.isFetchNextPageError}
            onLoad={pages.fetchNextPage}
            skeleton={<Skeleton className="h-40 w-full" />}
          />
        </>
      )}
    </div>
  );
}
