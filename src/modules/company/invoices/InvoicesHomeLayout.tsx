"use client";

import { Suspense, use } from "react";
import { AutoLoadMore } from "@/components/AutoLoadMore";
import { ListState } from "@/components/data-table/ListState";
import { SearchField } from "@/components/data-table/SearchField";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { addDays, formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { addMoney, formatMoney } from "@/lib/money";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { dhakaDay, plural } from "./money";
import { InvoiceChart } from "./sections/InvoiceChart";
import { InvoiceWall, InvoiceWallSkeleton } from "./sections/InvoiceWall";
import { useInvoices, useRecentInvoices } from "./services/invoices.service.hooks";

type TInvoicesHomeLayoutProps = {
  params: Promise<{ companySlug: string }>;
};

const CHART_DAYS = 12;

export function InvoicesHomeLayout(props: TInvoicesHomeLayoutProps) {
  const { params } = props;

  return (
    <PageBody>
      <Suspense fallback={<InvoiceWallSkeleton />}>
        <InvoicesContent params={params} />
      </Suspense>
    </PageBody>
  );
}

// Every company role may open it; the server shows staff only their own invoices.
function InvoicesContent(props: TInvoicesHomeLayoutProps) {
  const { params } = props;
  const { companySlug } = use(params);
  const { activeCompany } = useWorkspaceSession();
  const list = useListParams(["day"]);
  const chosen = list.values.day;
  const base = `/workspace/${companySlug}`;

  const today = todayInDhaka();
  const days = Array.from({ length: CHART_DAYS }, (_, index) =>
    addDays(today, index - CHART_DAYS + 1),
  );
  const recent = useRecentInvoices(days[0]);
  const all = useInvoices(list.search);

  // A later page that fails keeps the pages already shown; AutoLoadMore offers it again.
  const allState = {
    isPending: all.isPending,
    error: all.data ? null : all.error,
    refetch: all.refetch,
  };
  const needle = list.search.toLowerCase();
  const ofDay = (recent.data ?? []).filter((row) => dhakaDay(row.createdAt) === chosen);
  const rows = chosen
    ? ofDay.filter((row) =>
        `${row.invoiceNumber} ${row.salesOrder.soNumber} ${row.shopName}`
          .toLowerCase()
          .includes(needle),
      )
    : (all.data?.pages.flatMap((page) => page.data).filter((row) => row.isCurrent) ?? []);

  return (
    <>
      <PageHeader title="Invoices" />
      <InvoiceChart
        days={days}
        today={today}
        invoices={recent.data}
        error={recent.error}
        onRetry={() => recent.refetch()}
        chosen={chosen}
        onChoose={(day) => list.set("day", day)}
      />
      <Panel className="flex flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 className="text-title-md">{chosen ? formatWeekday(chosen) : "All invoices"}</h2>
          <ShowIf condition={chosen !== ""}>
            <p className="text-body-sm text-muted" aria-live="polite">
              {plural(ofDay.length, "invoice")},{" "}
              {formatMoney(addMoney("0.00", ...ofDay.map((row) => row.totalAmount)))}
            </p>
            <BaseButton variant="secondary" size="sm" onClick={() => list.set("day", "")}>
              Show all days
            </BaseButton>
          </ShowIf>
        </div>
        <SearchField
          value={list.search}
          onSearch={(value) => list.set("search", value)}
          placeholder="Invoice, order or shop"
          className="w-full lg:w-80"
        />
      </Panel>
      <ListState
        query={chosen ? recent : allState}
        rows={rows}
        isFramed
        isFiltered={list.isFiltered}
        onClearFilters={list.clear}
        deniedHref={`${base}/receiving`}
        skeleton={<InvoiceWallSkeleton />}
        empty={
          <EmptyState
            art="/website/approvals.svg"
            title="No invoices yet"
            description="The first one comes when an order is packed."
          />
        }
      >
        <InvoiceWall invoices={rows} base={base} companyName={activeCompany.name} />
        {chosen ? null : (
          <AutoLoadMore
            hasMore={all.hasNextPage}
            isLoading={all.isFetchingNextPage}
            isFailed={all.isFetchNextPageError}
            onLoad={all.fetchNextPage}
            skeleton={<InvoiceWallSkeleton count={4} />}
          />
        )}
      </ListState>
    </>
  );
}
