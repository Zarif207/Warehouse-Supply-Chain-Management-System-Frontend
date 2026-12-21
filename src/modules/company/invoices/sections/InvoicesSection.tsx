"use client";

import { Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useInvoices } from "../services/invoices.service.hooks";

type TInvoicesSectionProps = {
  companySlug: string;
};

export function InvoicesSection(props: TInvoicesSectionProps) {
  const { companySlug } = props;
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const invoicesQuery = useInvoices({ query: useDeferredValue(query) });
  const invoices = invoicesQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = invoicesQuery.data?.pages[0]?.meta?.total ?? 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <Input
          type="search"
          aria-label="Search invoices"
          placeholder="Search by invoice, order or shop"
          defaultValue={query}
          className="pl-10"
          onChange={(event) => setUrlParam("q", event.target.value)}
        />
      </div>
      {invoicesQuery.isSuccess && (
        <p className="text-body-sm text-muted" aria-live="polite">
          Showing {invoices.length} of {total} invoices
        </p>
      )}
      <div className="rounded-md border border-hairline bg-canvas">
        {invoicesQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
        {invoicesQuery.isError &&
          (isApiError(invoicesQuery.error) && invoicesQuery.error.kind === "forbidden" ? (
            <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
          ) : (
            <ErrorState
              message={invoicesQuery.error.message}
              onRetry={() => invoicesQuery.refetch()}
            />
          ))}
        {invoicesQuery.isSuccess &&
          (invoices.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No invoices match your search"
              description="Try a different invoice number, order or shop."
              action={
                <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                  Clear search
                </Button>
              }
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Shop</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">New total due</TableHead>
                  <TableHead>Version</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <Link
                          href={`/workspace/${companySlug}/invoices/${invoice.id}`}
                          className="text-title-sm hover:underline"
                        >
                          {invoice.invoiceNumber}
                        </Link>
                        <span className="text-body-sm text-muted">
                          Order {invoice.salesOrder.soNumber}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{invoice.shopName}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {formatDate(invoice.createdAt.slice(0, 10))}
                    </TableCell>
                    <TableCell className="text-right tabular-nums whitespace-nowrap">
                      {formatMoney(invoice.totalAmount)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums whitespace-nowrap">
                      {formatMoney(invoice.dueAmount)}
                    </TableCell>
                    <TableCell>
                      {invoice.revisionNo > 1 ? (
                        <Badge variant="outline">Revised</Badge>
                      ) : (
                        <Badge variant="neutral">Original</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ))}
        {invoicesQuery.isSuccess && (
          <InfiniteScrollFooter
            shown={invoices.length}
            total={total}
            onLoadMore={() => {
              if (invoicesQuery.hasNextPage && !invoicesQuery.isFetchingNextPage) {
                void invoicesQuery.fetchNextPage();
              }
            }}
          />
        )}
      </div>
    </div>
  );
}
