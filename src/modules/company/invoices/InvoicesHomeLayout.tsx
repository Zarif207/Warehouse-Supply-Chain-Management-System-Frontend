"use client";
import { Suspense, use } from "react";
import { AutoLoadMore } from "@/components/AutoLoadMore";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { ListState } from "@/components/data-table/ListState";
import { SearchField } from "@/components/data-table/SearchField";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { PageBody, Panel } from "@/components/Panel";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { InvoiceList, InvoiceListSkeleton } from "./sections/InvoiceList";
import { useInvoices } from "./services/invoices.service.hooks";
type TInvoicesHomeLayoutProps = { params: Promise<{ companySlug: string }> };
export function InvoicesHomeLayout(props: TInvoicesHomeLayoutProps) {
  return (
    <PageBody>
      <Suspense fallback={<InvoiceListSkeleton />}>
        <InvoicesContent params={props.params} />
      </Suspense>
    </PageBody>
  );
}
function InvoicesContent(props: TInvoicesHomeLayoutProps) {
  const { companySlug } = use(props.params);
  const { activeCompany } = useWorkspaceSession();
  const list = useListParams([]);
  const all = useInvoices(list.search);
  const rows = all.data?.pages.flatMap((page) => page.data).filter((row) => row.isCurrent) ?? [];
  const base = `/workspace/${companySlug}`;
  return (
    <>
      <PageHeader title="Invoices" description={activeCompany.name} />
      <Panel className="overflow-hidden">
        <div className="bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-4 px-8 pt-8">
            <div className="pb-8">
              <p className="text-title-md">Open an invoice to see its payment balance</p>
            </div>
            <div className="hidden items-end gap-4 sm:flex">
              <TruckMark
                first="fill-canvas"
                second="fill-ink"
                wheel="stroke-ink"
                className="w-32"
              />
              <ShopArt awning="text-primary-soft" className="w-28" />
            </div>
          </div>
          <div className="road h-4" />
        </div>
      </Panel>
      <Panel className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <h2 className="text-title-md">All invoices</h2>
          <SearchField
            value={list.search}
            onSearch={(value) => list.set("search", value)}
            placeholder="Invoice, order or shop"
            className="w-full sm:w-80"
          />
        </div>
        <ListState
          query={{
            isPending: all.isPending,
            error: all.data ? null : all.error,
            refetch: all.refetch,
          }}
          rows={rows}
          isFiltered={list.isFiltered}
          onClearFilters={list.clear}
          deniedHref={`${base}/receiving`}
          skeleton={<InvoiceListSkeleton />}
          empty={
            <EmptyState
              art="/website/approvals.svg"
              title="No invoices yet"
              description="The first one comes when an order is packed."
            />
          }
        >
          <InvoiceList base={base} invoices={rows} />
          <AutoLoadMore
            hasMore={all.hasNextPage}
            isLoading={all.isFetchingNextPage}
            isFailed={all.isFetchNextPageError}
            onLoad={all.fetchNextPage}
            skeleton={<InvoiceListSkeleton count={4} />}
          />
        </ListState>
      </Panel>
    </>
  );
}
