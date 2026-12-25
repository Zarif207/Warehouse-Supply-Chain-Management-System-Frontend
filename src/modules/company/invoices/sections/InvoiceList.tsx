import { AutoLoadMore } from "@/components/AutoLoadMore";
import { ListState } from "@/components/data-table/ListState";
import { SearchField } from "@/components/data-table/SearchField";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatDayMonth } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { dhakaDay } from "../money";
import { useInvoices } from "../services/invoices.service.hooks";

type TInvoiceListProps = {
  base: string;
  openedId: string;
};

// The other invoices, beside the opened one. A phone shows only the opened invoice.
export function InvoiceList(props: TInvoiceListProps) {
  const { base, openedId } = props;
  const list = useListParams([]);
  const query = useInvoices(list.search);
  const rows = query.data?.pages.flatMap((page) => page.data).filter((row) => row.isCurrent) ?? [];
  // The search word stays when another invoice is opened.
  const suffix = list.search ? `?search=${encodeURIComponent(list.search)}` : "";

  return (
    <Panel
      data-print="skip"
      aria-label="Invoices"
      className="hidden w-72 shrink-0 flex-col lg:flex 2xl:w-80"
    >
      <div className="border-b border-hairline p-3">
        <SearchField
          value={list.search}
          onSearch={(value) => list.set("search", value)}
          placeholder="Invoice, order or shop"
        />
      </div>
      <div className="max-h-192 overflow-y-auto">
        <ListState
          query={{
            isPending: query.isPending,
            error: query.data ? null : query.error,
            refetch: query.refetch,
          }}
          rows={rows}
          isFiltered={list.isFiltered}
          onClearFilters={list.clear}
          deniedHref={`${base}/invoices`}
          skeleton={<InvoiceListSkeleton />}
          empty={<EmptyState title="No invoices yet" />}
        >
          <ul>
            {rows.map((row) => (
              <li key={row.id} className="border-b border-hairline-soft last:border-b-0">
                <Link
                  href={`${base}/invoices/${row.id}${suffix}`}
                  aria-current={row.id === openedId ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between gap-3 border-l-4 border-transparent px-4 py-3 hover:bg-surface-soft",
                    row.id === openedId && "border-ink bg-surface-strong hover:bg-surface-strong",
                  )}
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-title-sm">{row.shopName}</span>
                    <span className="text-caption-sm text-muted">
                      {row.invoiceNumber}, {formatDayMonth(dhakaDay(row.createdAt))}
                    </span>
                  </span>
                  <span className="shrink-0 text-body-sm font-semibold tabular-nums">
                    {formatMoney(row.totalAmount)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <AutoLoadMore
            hasMore={query.hasNextPage}
            isLoading={query.isFetchingNextPage}
            isFailed={query.isFetchNextPageError}
            onLoad={query.fetchNextPage}
            skeleton={<InvoiceListSkeleton />}
          />
        </ListState>
      </div>
    </Panel>
  );
}

function InvoiceListSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-4" aria-busy="true" aria-label="Loading invoices">
      {Array.from({ length: 5 }, (_, index) => (
        <Skeleton key={index} className="h-10 w-full" />
      ))}
    </div>
  );
}
