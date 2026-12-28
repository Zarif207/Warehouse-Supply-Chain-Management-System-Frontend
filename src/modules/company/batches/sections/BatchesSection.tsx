"use client";

import { Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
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
import { ProductTile } from "@/components/art/ProductTile";
import { Panel } from "@/components/Panel";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { ShelfArt } from "@/modules/company/inventory/sections/StockOverview";
import { BatchBlockModal } from "./BatchBlockModal";
import type { TBatch } from "../batches.types";
import { isApiError } from "@/lib/apiError";
import { formatDate, formatDayMonth } from "@/lib/formatDate";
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

  const [selectedId, setSelectedId] = useState<string>();
  const [block, setBlock] = useState<TBatch>();
  const [drawer, setDrawer] = useState<TBatch>();
  const wide = useMediaQuery("(min-width: 1024px)");

  // Batches and recalls are for the owner and the manager (PRD roles table).
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;

  const batches = (batchesQuery.data?.pages.flatMap((page) => page.data) ?? []).sort((a, b) =>
    (a.expiryDate ?? "9999").localeCompare(b.expiryDate ?? "9999"),
  );
  const selected = batches.find((b) => b.id === selectedId) ?? batches[0];
  const expired = batches.filter((b) => b.isExpired);
  const soon = batches.filter((b) => b.isExpiringSoon && !b.isExpired);
  const total = batchesQuery.data?.pages[0]?.meta?.total ?? 0;
  const countOf = (count: number) =>
    `${count} ${count === 1 ? "batch" : "batches"}${batchesQuery.hasNextPage ? " shown" : ""}`;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Batches and expiry" description="First to expire on top" />

      <div className="grid gap-3 sm:grid-cols-3">
        <Panel className="bg-primary p-5 text-on-primary">
          <p className="font-semibold">Expired, still on the shelf</p>
          <p className="text-display-lg">
            {formatCount(expired.reduce((sum, b) => sum + b.stock.onHand, 0))} pieces
          </p>
          <p className="text-caption-sm">{countOf(expired.length)}. They cannot be sold.</p>
        </Panel>
        <Panel className="p-5">
          <p className="font-semibold">Expiring soon</p>
          <p className="text-display-lg">
            {formatCount(soon.reduce((sum, b) => sum + b.stock.onHand, 0))} pieces
          </p>
          <p className="text-caption-sm text-muted">{countOf(soon.length)}. Sell these first.</p>
        </Panel>
        <Panel className="p-5">
          <p className="font-semibold">Matching batches</p>
          <p className="text-display-lg">{total}</p>
        </Panel>
      </div>
      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        <Panel className="overflow-hidden lg:col-span-2">
          <div className="flex flex-col gap-3 p-4 xl:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <Input
                type="search"
                aria-label="Search batches"
                placeholder="Batch, product or SKU"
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

          <div className="px-3 pb-4">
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
                <ul className="flex flex-col gap-1">
                  {batches.map((batch) => (
                    <li key={batch.id}>
                      <button
                        type="button"
                        aria-pressed={selected?.id === batch.id}
                        onClick={() => {
                          setSelectedId(batch.id);
                          if (!wide) setDrawer(batch);
                        }}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-md p-3 text-left hover:bg-surface-soft",
                          selected?.id === batch.id && "lg:bg-primary-soft",
                        )}
                      >
                        <ProductTile name={batch.product.name} className="size-11" />
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold">{batch.product.name}</p>
                          <p className="text-caption-sm text-muted">
                            {batch.batchNumber}, {batch.supplier?.name ?? "Opening stock"}
                          </p>
                          <p className="text-caption-sm text-muted">
                            {batch.expiryDate ? formatDate(batch.expiryDate) : "No expiry"}
                          </p>
                          <span className="mt-1 inline-block sm:hidden">
                            <BatchStatusBadge batch={batch} />
                          </span>
                        </div>
                        <span className="max-sm:hidden">
                          <BatchStatusBadge batch={batch} />
                        </span>
                        <div className="text-right">
                          <p className="font-semibold">{formatCount(batch.stock.onHand)}</p>
                          <p className="text-caption-sm text-muted">pieces</p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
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
        </Panel>
        {selected ? (
          <Panel className="flex min-w-0 flex-col overflow-hidden max-lg:hidden lg:sticky lg:top-24 lg:self-start">
            <BatchSummary batch={selected} base={base} onBlock={setBlock} />
          </Panel>
        ) : null}
      </div>
      <Drawer
        open={Boolean(drawer) && !wide}
        onOpenChange={(open) => !open && setDrawer(undefined)}
        initialPageId="batch"
      >
        <Drawer.Page id="batch" title={drawer?.product.name ?? "Batch"}>
          {drawer ? (
            <BatchSummary
              batch={drawer}
              base={base}
              onBlock={(batch) => {
                setDrawer(undefined);
                setBlock(batch);
              }}
            />
          ) : null}
        </Drawer.Page>
      </Drawer>
      {block ? (
        <BatchBlockModal batch={block} base={base} onClose={() => setBlock(undefined)} />
      ) : null}
    </div>
  );
}

// The chosen batch: beside the list on a wide screen, in a drawer on a smaller one.
function BatchSummary(props: { batch: TBatch; base: string; onBlock: (batch: TBatch) => void }) {
  const { batch, base, onBlock } = props;

  return (
    <>
      <div className="bg-primary p-5 text-on-primary">
        <p className="font-semibold">{expiryHeading(batch)}</p>
        <p className="text-display-xl">{formatCount(batch.stock.onHand)} pieces</p>
        <div className="mt-5">
          <ShelfArt
            name={batch.product.name}
            label={batch.batchNumber}
            count={batch.stock.onHand}
          />
        </div>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center gap-3">
          <ProductTile name={batch.product.name} className="size-12" />
          <div>
            <p className="font-semibold">{batch.product.name}</p>
            <p className="text-caption-sm text-muted">{batch.batchNumber}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-body-sm">
          {[
            { label: "Free to sell", value: batch.stock.available },
            { label: "Reserved", value: batch.stock.reserved },
            { label: "Quarantine", value: batch.stock.quarantined },
          ].map((figure) => (
            <div key={figure.label}>
              <p className="text-muted">{figure.label}</p>
              <p className="text-title-md">{figure.value}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between gap-2 border-t border-hairline-soft pt-3">
          <span className="text-muted">Supplier</span>
          <strong>{batch.supplier?.name ?? "Opening stock"}</strong>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-muted">Status</span>
          <BatchStatusBadge batch={batch} />
        </div>
      </div>
      <div className="mt-auto flex flex-wrap justify-end gap-2 p-5">
        <Button variant="secondary" size="sm" onClick={() => onBlock(batch)}>
          {batch.status === "BLOCKED" ? "Allow it again" : "Block batch"}
        </Button>
        <Button asChild size="sm">
          <Link href={`${base}/batches/${batch.id}`}>Open batch</Link>
        </Button>
      </div>
    </>
  );
}

function expiryHeading(batch: TBatch) {
  if (!batch.expiryDate) return "No expiry date";
  return batch.isExpired
    ? `Expired ${formatDayMonth(batch.expiryDate)}`
    : `Expires ${formatDate(batch.expiryDate)}`;
}
