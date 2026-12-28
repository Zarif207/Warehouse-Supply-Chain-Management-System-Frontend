"use client";

import { ClipboardCheck, Plus } from "lucide-react";
import { useState } from "react";
import { Panel } from "@/components/Panel";
import { getScopeLabel } from "../stock-count-status";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useStockCounts } from "../services/stock-counts.service.hooks";
import { CountPanel } from "./CountPanel";
import { StartCountDialog } from "./StartCountDialog";
import { StockCountsTable } from "./StockCountsTable";

const HEADER = { title: "Stock counts", description: "Count shelves, then approve what differs" };

type TStockCountsSectionProps = {
  companySlug: string;
  canManage: boolean;
};

export function StockCountsSection(props: TStockCountsSectionProps) {
  const { companySlug, canManage } = props;
  const countsQuery = useStockCounts();
  const [selectedId, setSelectedId] = useState("");
  const [isStartOpen, setIsStartOpen] = useState(false);

  if (countsQuery.isPending) {
    return (
      <div className="flex flex-col gap-6" aria-busy="true">
        <PageHeader {...HEADER} />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }
  if (countsQuery.isError) {
    const error = countsQuery.error;
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => countsQuery.refetch()} />;
  }

  const pages = countsQuery.data.pages;
  const counts = pages.flatMap((page) => page.data);
  const total = pages[pages.length - 1].meta?.total ?? counts.length;
  // Work waiting for someone comes first: an open count, then one waiting for approval.
  const selected =
    counts.find((item) => item.id === selectedId) ??
    (canManage
      ? counts.find((item) => item.status === "SUBMITTED" || item.status === "PARTLY_APPROVED")
      : undefined) ??
    counts.find((item) => item.status === "OPEN") ??
    counts[0];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        {...HEADER}
        actions={
          canManage && (
            <Button
              onClick={() => {
                setIsStartOpen(true);
              }}
            >
              <Plus aria-hidden="true" />
              Start a count
            </Button>
          )
        }
      />

      {selected ? (
        <CountPanel key={selected.id} countId={selected.id} canManage={canManage}>
          <Panel className="flex flex-col gap-3 p-4">
            <h2 className="text-title-md">Being counted now</h2>
            {counts
              .filter((item) => item.status === "OPEN")
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="rounded-md p-3 text-left shadow-card"
                >
                  <p className="font-semibold">
                    {item.countNumber}, {getScopeLabel(item)}
                  </p>
                  <p className="text-caption-sm text-muted">
                    {item.warehouse.name}, {item.assignedTo.name}
                  </p>
                  {item.items.length ? (
                    <>
                      <p className="text-caption-sm text-muted">
                        {item.items.filter((l) => l.countedQty !== null).length} of{" "}
                        {item.items.length} counted
                      </p>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-strong">
                        <div
                          className="h-full bg-primary"
                          style={{
                            width: `${(item.items.filter((l) => l.countedQty !== null).length / item.items.length) * 100}%`,
                          }}
                        />
                      </div>
                    </>
                  ) : null}
                </button>
              ))}
            <p className="text-caption-sm text-muted">
              The counter does not see the expected number.
            </p>
          </Panel>
        </CountPanel>
      ) : (
        <div className="rounded-md border border-hairline bg-canvas">
          <EmptyState
            icon={ClipboardCheck}
            title="No counts yet"
            description={
              canManage
                ? "Start a count of a shelf, a rack, a zone or a whole warehouse."
                : "A manager gives you a count to do. It shows up here."
            }
          />
        </div>
      )}

      {counts.length > 0 && (
        <Panel aria-labelledby="all-counts-heading">
          <h2 id="all-counts-heading" className="px-4 pt-4 pb-2 text-title-md">
            All counts
          </h2>
          <StockCountsTable
            counts={counts}
            selectedId={selected?.id ?? ""}
            onSelect={setSelectedId}
          />
          <InfiniteScrollFooter
            shown={counts.length}
            total={total}
            onLoadMore={() => {
              if (!countsQuery.isFetchingNextPage) void countsQuery.fetchNextPage();
            }}
          />
        </Panel>
      )}

      <StartCountDialog open={isStartOpen} onClose={() => setIsStartOpen(false)} />
    </div>
  );
}
