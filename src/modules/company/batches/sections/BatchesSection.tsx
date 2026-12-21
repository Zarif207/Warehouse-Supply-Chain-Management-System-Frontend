"use client";

import { Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { BatchStatusBadge } from "../BatchStatusBadge";
import { batchStatuses } from "../batches.types";
import { useBatches } from "../services/batches.service.hooks";

type TBatchesSectionProps = {
  companySlug: string;
};

const statusLabels: Record<(typeof batchStatuses)[number], string> = {
  ACTIVE: "Can be sold",
  BLOCKED: "Blocked",
  EXPIRED: "Expired",
};

export function BatchesSection(props: TBatchesSectionProps) {
  const { companySlug } = props;
  const base = `/workspace/${companySlug}`;
  const { role } = useWorkspaceSession();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const status = searchParams.get("status") ?? "all";
  const expiry = searchParams.get("expiry") ?? "all";
  const batchesQuery = useBatches({ query: useDeferredValue(query), status, expiry });

  // Batches and recalls are for the owner and the manager (PRD roles table).
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;

  const batches = batchesQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = batchesQuery.data?.pages[0]?.meta?.total ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Batches"
        description="Find a batch to see where it went, block it or send a recall."
      />

      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search batches"
            placeholder="Search by batch number, product or SKU"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="xl:w-48">
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => setUrlParam("status", event.target.value, "all")}
          >
            <option value="all">All statuses</option>
            {batchStatuses.map((item) => (
              <option key={item} value={item}>
                {statusLabels[item]}
              </option>
            ))}
          </Select>
        </div>
        <div className="xl:w-48">
          <Select
            aria-label="Filter by expiry"
            value={expiry}
            onChange={(event) => setUrlParam("expiry", event.target.value, "all")}
          >
            <option value="all">Any expiry</option>
            <option value="soon">Expiring soon</option>
            <option value="expired">Expired</option>
          </Select>
        </div>
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {batchesQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
        {batchesQuery.isError &&
          (isApiError(batchesQuery.error) && batchesQuery.error.kind === "forbidden" ? (
            <AccessDenied backHref={`${base}/dashboard`} />
          ) : (
            <ErrorState
              message={batchesQuery.error.message}
              onRetry={() => batchesQuery.refetch()}
            />
          ))}
        {batchesQuery.isSuccess &&
          (batches.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No batches match your filters"
              description="Try a different search or clear the filters."
              action={
                <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="text-right">On hand</TableHead>
                  <TableHead className="text-right">Available</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {batches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell>
                      <Link
                        href={`${base}/batches/${batch.id}`}
                        className="text-title-sm hover:underline"
                      >
                        {batch.batchNumber}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span>{batch.product.name}</span>
                        <span className="text-body-sm text-muted">{batch.product.sku}</span>
                      </div>
                    </TableCell>
                    <TableCell>{batch.supplier?.name ?? "Opening stock"}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {batch.expiryDate ? formatDate(batch.expiryDate) : "No expiry"}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCount(batch.stock.onHand)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCount(batch.stock.available)}
                    </TableCell>
                    <TableCell>
                      <BatchStatusBadge batch={batch} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ))}
        {batchesQuery.isSuccess && (
          <InfiniteScrollFooter
            shown={batches.length}
            total={total}
            onLoadMore={() => {
              if (batchesQuery.hasNextPage && !batchesQuery.isFetchingNextPage) {
                void batchesQuery.fetchNextPage();
              }
            }}
          />
        )}
      </div>
    </div>
  );
}
