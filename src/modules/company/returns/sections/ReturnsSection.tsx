"use client";

import { PackageX } from "lucide-react";
import { useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { ProductTile } from "@/components/art/ProductTile";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { isInQuarantine } from "../returns-summary";
import type { TReturn } from "../returns.types";
import { useQuarantine, useReturns } from "../services/returns.service.hooks";
import { ReturnDecisionForm } from "./ReturnDecisionForm";
import { ReturnFormDialog } from "./ReturnFormDialog";
import { ReturnsList } from "./ReturnsList";
import { ReturnsSummary } from "./ReturnsSummary";

export function ReturnsSection({ companySlug }: { companySlug: string }) {
  const returnsQuery = useReturns({ status: "all" });
  const quarantineQuery = useQuarantine();
  const [selected, setSelected] = useState<TReturn | null>(null);
  const [recording, setRecording] = useState(false);
  const [all, setAll] = useState(false);

  if (returnsQuery.isPending || quarantineQuery.isPending)
    return (
      <div className="space-y-4">
        <Skeleton className="h-40 w-full" />
        <div className="grid gap-4 lg:grid-cols-[3fr_1fr]">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  const error = returnsQuery.error ?? quarantineQuery.error;
  if (error) {
    if (isApiError(error) && error.kind === "forbidden")
      return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
    return (
      <ErrorState
        message={error.message}
        onRetry={() => {
          returnsQuery.refetch();
          quarantineQuery.refetch();
        }}
      />
    );
  }
  const returns = returnsQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const rows = quarantineQuery.data ?? [];
  // Oldest first: that one is decided first.
  const waiting = returns
    .filter(isInQuarantine)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const decided = returns.filter((item) => !isInQuarantine(item));
  const other = rows.filter((row) => !returns.some((item) => item.id === row.sourceId));
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Returns"
        description="Returned pieces wait here until you decide"
        actions={
          <BaseButton variant="secondary" onClick={() => setRecording(true)}>
            Record a return
          </BaseButton>
        }
      />
      <ReturnsSummary rows={rows} />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
        <Panel className="p-4">
          <h2 className="mb-3 text-title-md">Waiting for your decision</h2>
          {!waiting.length && !other.length ? (
            <EmptyState
              icon={PackageX}
              title="Nothing waiting"
              description="Returns show up here when goods come back."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
              {waiting.map((item, index) => (
                <article
                  key={item.id}
                  className="flex min-h-48 flex-col gap-2 rounded-lg p-4 shadow-card"
                >
                  <div>
                    <h3 className="text-title-sm">
                      {item.returnNumber}, {item.shop.name}
                    </h3>
                    <p className="text-body-sm text-muted">Shop return, {item.warehouse.name}</p>
                  </div>
                  {item.items
                    .filter((line) => !line.decision)
                    .map((line) => (
                      <div key={line.id} className="flex items-start gap-2">
                        <ProductTile name={line.product.name} className="size-9" />
                        <div className="flex-1">
                          <p className="text-title-sm">{line.product.name}</p>
                          <div className="flex flex-wrap gap-1">
                            {Array.from({ length: Math.min(line.quantity, 12) }, (_, i) => (
                              <ProductTile key={i} name={line.product.name} className="size-3" />
                            ))}
                          </div>
                        </div>
                        <strong>{line.quantity}</strong>
                      </div>
                    ))}
                  <BaseButton
                    size="sm"
                    variant={index === 0 ? "primary" : "secondary"}
                    className="mt-auto self-end"
                    onClick={() => setSelected(item)}
                  >
                    Decide
                  </BaseButton>
                </article>
              ))}
              {other.map((row) => (
                <article
                  key={row.id}
                  className="flex min-h-48 flex-col gap-2 rounded-lg p-4 shadow-card"
                >
                  <h3 className="text-title-sm">{row.sourceNumber}</h3>
                  <p className="text-body-sm text-muted">
                    {sourceLabel(row.sourceType)}, {row.warehouse.name}
                  </p>
                  <div className="flex items-center gap-2">
                    <ProductTile name={row.product.name} className="size-9" />
                    <span className="flex-1">{row.product.name}</span>
                    <strong>{row.quantity}</strong>
                  </div>
                  <p className="mt-auto text-body-sm text-muted">
                    Decision unavailable for this source.
                  </p>
                </article>
              ))}
            </div>
          )}
        </Panel>
        <Panel className="flex flex-col gap-3 p-4">
          <h2 className="text-title-md">Decided</h2>
          {decided.slice(0, 7).map((item) => {
            const dispositions = new Set(item.items.map((line) => line.decision?.disposition));
            const decision =
              dispositions.size === 1 ? item.items[0]?.decision?.disposition : undefined;
            return (
              <button
                key={item.id}
                type="button"
                className="flex items-center justify-between gap-2 rounded-md p-3 text-left shadow-card"
                onClick={() => setSelected(item)}
              >
                <div>
                  <p className="text-title-sm">
                    {item.returnNumber}, {item.shop.name}
                  </p>
                  <p className="text-body-sm text-muted">
                    {formatDate(item.createdAt.slice(0, 10))}, credit{" "}
                    {formatMoney(item.creditAmount)}
                  </p>
                </div>
                <StatusPill
                  tone={
                    decision === "PUT_BACK"
                      ? "done"
                      : decision === "RETURN_TO_SUPPLIER"
                        ? "waiting"
                        : "neutral"
                  }
                >
                  {decision === "PUT_BACK"
                    ? "Put back"
                    : decision === "RETURN_TO_SUPPLIER"
                      ? "Sent back"
                      : decision === "DISPOSE"
                        ? "Thrown away"
                        : "Decided"}
                </StatusPill>
              </button>
            );
          })}
          {!decided.length && <p className="text-body-sm text-muted">No decided returns yet.</p>}
          <BaseButton variant="secondary" className="mt-auto self-end" onClick={() => setAll(!all)}>
            {all ? "Hide all returns" : "See all returns"}
          </BaseButton>
        </Panel>
      </div>
      {all && (
        <Panel className="p-4">
          <ReturnsList
            returns={returns}
            selectedId={selected?.id ?? ""}
            onSelect={(id) => setSelected(returns.find((item) => item.id === id) ?? null)}
          />
          {returnsQuery.hasNextPage && (
            <BaseButton
              variant="secondary"
              disabled={returnsQuery.isFetchingNextPage}
              onClick={() => returnsQuery.fetchNextPage()}
            >
              Load more returns
            </BaseButton>
          )}
        </Panel>
      )}
      {recording && <ReturnFormDialog onClose={() => setRecording(false)} />}
      {selected && (
        <ReturnDecisionForm
          key={selected.id}
          item={selected}
          quarantine={rows}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

// Where quarantine stock came from, as words: "TRANSFER" reads "Transfer".
function sourceLabel(type: string) {
  const words = type.replaceAll("_", " ").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
