"use client";

import { ClipboardCheck, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { useStartStockCount, useStockCounts } from "../services/stock-counts.service.hooks";
import { stockCountsDescription } from "../stock-count-status";
import type { TStartCountValues } from "../stock-counts.types";
import { CountPanel } from "./CountPanel";
import { StartCountDialog } from "./StartCountDialog";
import { StockCountsTable } from "./StockCountsTable";

const HEADER = { title: "Stock counts", description: stockCountsDescription };

type TStockCountsSectionProps = {
  companySlug: string;
  canManage: boolean;
};

export function StockCountsSection(props: TStockCountsSectionProps) {
  const { companySlug, canManage } = props;
  const countsQuery = useStockCounts();
  const start = useStartStockCount();
  const [selectedId, setSelectedId] = useState("");
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [startError, setStartError] = useState("");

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
    counts.find((item) => item.status === "OPEN") ??
    counts[0];

  const handleStart = (values: TStartCountValues) => {
    start.mutate(values, {
      onSuccess: () => {
        toast.success("Count started", { description: "The counter sees it in their list." });
        setIsStartOpen(false);
        setStartError("");
      },
      onError: (error) => setStartError(error.message),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        {...HEADER}
        actions={
          canManage && (
            <Button
              onClick={() => {
                setStartError("");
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
        <CountPanel key={selected.id} countId={selected.id} canManage={canManage} />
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
        <section className="flex min-w-0 flex-col gap-3" aria-labelledby="all-counts-heading">
          <h2 id="all-counts-heading" className="text-title-md">
            All counts
          </h2>
          <div className="rounded-md border border-hairline bg-canvas">
            <StockCountsTable
              counts={counts}
              selectedId={selected?.id ?? ""}
              onSelect={setSelectedId}
            />
          </div>
          <InfiniteScrollFooter
            shown={counts.length}
            total={total}
            onLoadMore={() => {
              if (!countsQuery.isFetchingNextPage) void countsQuery.fetchNextPage();
            }}
          />
        </section>
      )}

      <StartCountDialog
        open={isStartOpen}
        saving={start.isPending}
        serverError={startError}
        onSave={handleStart}
        onClose={() => setIsStartOpen(false)}
      />
    </div>
  );
}
