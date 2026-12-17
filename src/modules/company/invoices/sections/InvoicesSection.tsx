"use client";

import { Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { formatBdt } from "@/lib/formatNumber";
import { formatDate } from "@/lib/formatDate";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { getNewDue, getTotal } from "../invoice-totals";
import type { TInvoice } from "../invoices.types";

type TInvoicesSectionProps = {
  invoices: TInvoice[];
  companySlug: string;
};

export function InvoicesSection(props: TInvoicesSectionProps) {
  const { invoices, companySlug } = props;
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const needle = query.trim().toLowerCase();
  const visible = invoices.filter(
    (invoice) =>
      !needle ||
      [invoice.number, invoice.orderNumber, invoice.shopName].some((value) =>
        value.toLowerCase().includes(needle),
      ),
  );
  const { count, showMore } = useVisibleCount(searchParams.toString());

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
      <p className="text-body-sm text-muted" aria-live="polite">
        Showing {visible.length} of {invoices.length} invoices
      </p>
      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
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
              {visible.slice(0, count).map((invoice) => {
                const latest = invoice.versions[0];
                return (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <Link
                          href={`/workspace/${companySlug}/invoices/${invoice.id}`}
                          className="text-title-sm hover:underline"
                        >
                          {invoice.number}
                        </Link>
                        <span className="text-body-sm text-muted">Order {invoice.orderNumber}</span>
                      </div>
                    </TableCell>
                    <TableCell>{invoice.shopName}</TableCell>
                    <TableCell className="whitespace-nowrap">{formatDate(invoice.date)}</TableCell>
                    <TableCell className="text-right tabular-nums whitespace-nowrap">
                      {formatBdt(getTotal(latest))}
                    </TableCell>
                    <TableCell className="text-right tabular-nums whitespace-nowrap">
                      {formatBdt(getNewDue(latest))}
                    </TableCell>
                    <TableCell>
                      {invoice.versions.length > 1 ? (
                        <Badge variant="outline">Revised</Badge>
                      ) : (
                        <Badge variant="neutral">Original</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
        <InfiniteScrollFooter
          shown={Math.min(count, visible.length)}
          total={visible.length}
          onLoadMore={showMore}
        />
      </div>
    </div>
  );
}
