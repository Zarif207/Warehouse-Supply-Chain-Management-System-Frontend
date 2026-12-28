"use client";
import { useState, type ReactNode } from "react";
import { PackArt } from "@/components/art/PackArt";
import { ProductTile } from "@/components/art/ProductTile";
import { FormError } from "@/components/form/FormField";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { StatusPill } from "@/components/status/StatusPill";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { packKindOf, toneOf } from "@/lib/packArt";
import { countOf } from "@/modules/company/picking/picking-progress";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { useApproveCountLine, useRecountCountLine } from "../services/stock-counts.service.hooks";
import { getDifferenceLabel, getScopeLabel, reasonLabels } from "../stock-count-status";
import {
  countReasons,
  type TCountLine,
  type TCountReason,
  type TStockCount,
} from "../stock-counts.types";

// Shelves drawn in the banner at most.
const MOST_SHELVES = 5;

export type TReviewRequest = { count: TStockCount; line: TCountLine; kind: "approve" | "recount" };
export function CountReview({
  count,
  onRequest,
  children,
}: {
  count: TStockCount;
  onRequest: (request: TReviewRequest) => void;
  // The third column: the counts being done now.
  children: ReactNode;
}) {
  const { role, membership } = useWorkspaceSession();
  const pending = count.items.filter((l) => l.lineStatus === "PENDING_APPROVAL");
  const matched = count.items.filter((l) => l.lineStatus === "MATCHED");
  const other = count.items.filter(
    (l) => l.lineStatus !== "PENDING_APPROVAL" && l.lineStatus !== "MATCHED",
  );
  return (
    <div className="flex flex-col gap-4">
      <Panel className="overflow-hidden">
        <div className="flex flex-wrap justify-between gap-3 p-5">
          <div>
            <h2 className="text-display-sm">
              {count.countNumber}, {getScopeLabel(count)}
            </h2>
            <p className="text-body-sm text-muted">
              {count.warehouse.name}, counted by {count.assignedTo.name}, started{" "}
              {formatDate(count.startedAt.slice(0, 10))}
            </p>
          </div>
          <StatusPill tone="waiting">Waiting for your approval</StatusPill>
        </div>
        <div className="bg-primary text-on-primary">
          <div className="flex flex-wrap items-end justify-between gap-4 px-5 pt-5 pb-3">
            <div>
              <p className="font-semibold">Needs your decision</p>
              <p className="text-display-xl">
                {pending.length}{" "}
                <span className="text-body-sm">
                  {pending.length === 1 ? "difference" : "differences"} in{" "}
                  {countOf(count.items.length, "line")}
                </span>
              </p>
            </div>
            <CountedShelves lines={count.items} />
          </div>
          <div className="road h-4" />
        </div>
      </Panel>
      <div className="grid items-stretch gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <Panel className="flex flex-col gap-4 p-4">
          {pending.length ? (
            pending.map((line) => {
              const own =
                role !== "owner" &&
                (line.countedBy?.id === membership.id || count.assignedTo.id === membership.id);
              return (
                <div key={line.id} className="flex flex-col gap-4 rounded-md p-3 shadow-card">
                  <LineFacts line={line} />
                  <div className="flex flex-wrap justify-end gap-2">
                    {own ? (
                      <p className="text-body-sm text-muted">
                        Another manager or the owner must approve your count.
                      </p>
                    ) : (
                      <>
                        <BaseButton
                          size="sm"
                          variant="secondary"
                          onClick={() => onRequest({ count, line, kind: "recount" })}
                        >
                          Ask for a recount
                        </BaseButton>
                        <BaseButton
                          size="sm"
                          onClick={() => onRequest({ count, line, kind: "approve" })}
                        >
                          Approve correction
                        </BaseButton>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-muted">No differences waiting.</p>
          )}
          {other.map((line) => (
            <div key={line.id} className="rounded-md p-3 shadow-card">
              <LineFacts line={line} />
              <p className="text-caption-sm text-muted">
                {line.lineStatus.replaceAll("_", " ").toLowerCase()}
              </p>
            </div>
          ))}
        </Panel>
        <Panel className="p-5">
          <div className="flex justify-between gap-3">
            <h2 className="text-title-md">{matched.length} lines match</h2>
            <StatusPill tone="done">No change</StatusPill>
          </div>
          <div className="grid gap-2 pt-3 sm:grid-cols-2">
            {matched.map((line) => (
              <div key={line.id} className="flex items-center gap-2 rounded-md p-2 shadow-card">
                <ProductTile name={line.product.name} className="size-8" />
                <span className="flex-1 text-caption-sm">{line.shelf.code}</span>
                <strong>{line.countedQty ?? "Not counted"}</strong>
              </div>
            ))}
          </div>
        </Panel>
        {children}
      </div>
    </div>
  );
}
// The shelves that were counted, drawn: a row of packs each, the one that differs in pink.
function CountedShelves({ lines }: { lines: TCountLine[] }) {
  const differs = new Set(
    lines.filter((l) => l.lineStatus === "PENDING_APPROVAL").map((l) => l.shelf.code),
  );
  // A whole warehouse has many shelves: the ones that differ are drawn first.
  const shelves = [...new Set(lines.map((l) => l.shelf.code))]
    .sort((a, b) => Number(differs.has(b)) - Number(differs.has(a)) || a.localeCompare(b))
    .slice(0, MOST_SHELVES)
    .sort((a, b) => b.localeCompare(a));
  return (
    <div className="flex w-full max-w-72 flex-col gap-1 rounded-md bg-canvas px-3 py-2 text-ink">
      {shelves.map((code) => (
        <div
          key={code}
          className={cn(
            "flex items-end gap-2 border-b border-hairline-soft px-1 py-0.5",
            differs.has(code) && "bg-primary-soft",
          )}
        >
          <div className="flex min-w-0 flex-1 flex-wrap gap-1">
            {lines
              .filter((l) => l.shelf.code === code)
              .map((l) => (
                <PackArt
                  key={l.id}
                  kind={packKindOf(l.product.name)}
                  className={cn("size-5", toneOf(l.product.name).art)}
                />
              ))}
          </div>
          <span className="text-caption-sm font-semibold">{code}</span>
        </div>
      ))}
    </div>
  );
}
function LineFacts({ line }: { line: TCountLine }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <ProductTile name={line.product.name} className="size-11" />
        <div>
          <p className="font-semibold">{line.product.name}</p>
          <p className="text-caption-sm text-muted">
            {line.shelf.code}
            {line.batch ? `, batch ${line.batch.batchNumber}` : ""}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Expected", value: line.systemQtyAtStart ?? "Unknown" },
          { label: "Counted", value: line.countedQty ?? "Unknown" },
          { label: "Difference", value: getDifferenceLabel(line) },
        ].map((item) => (
          <div key={item.label} className="rounded-md p-3 shadow-card">
            <p className="text-caption-sm text-muted">{item.label}</p>
            <p
              className={cn("text-display-md", item.label === "Difference" && "text-error-strong")}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
      <div>
        <p className="text-caption-sm text-muted">Reason given by the counter</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {countReasons.map((reason) => (
            <span
              key={reason}
              className={cn(
                "rounded-full px-3 py-1 text-caption-sm font-semibold",
                line.reason === reason
                  ? "bg-primary-soft text-primary-text"
                  : "bg-surface-soft text-muted",
              )}
            >
              {reasonLabels[reason]}
            </span>
          ))}
        </div>
        {line.note ? <p className="mt-2 text-body-sm">{line.note}</p> : null}
      </div>
    </>
  );
}
export function CountReviewModal({
  request,
  onClose,
}: {
  request: TReviewRequest;
  onClose: () => void;
}) {
  return (
    <MultipageModal open onOpenChange={(open) => !open && onClose()} initialPageId="question">
      <MultipageModal.Page
        id="question"
        title={request.kind === "approve" ? "Approve this correction?" : "Ask for a recount?"}
        description={`${request.count.countNumber}, shelf ${request.line.shelf.code}`}
        size="lg"
      >
        <ReviewQuestion {...request} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function ReviewQuestion({ count, line, kind }: TReviewRequest) {
  const approve = useApproveCountLine(count.id);
  const recount = useRecountCountLine(count.id);
  const { goTo, requestClose } = useMultipageModalSelector();
  const [reason, setReason] = useState<TCountReason | undefined>(line.reason ?? undefined);
  const [error, setError] = useState("");
  const run = () => {
    const onSuccess = () =>
      goTo(MODAL_KEYS.success, {
        title: kind === "approve" ? "Correction approved" : "Recount asked",
        message:
          kind === "approve"
            ? "The correction is written to stock movements."
            : "The counter will count the shelf again.",
        artwork: (
          <div className="w-full rounded-md p-4 text-left shadow-card">
            <p className="font-semibold">{line.product.name}</p>
            <p>Shelf {line.shelf.code}</p>
            {kind === "approve" ? (
              <>
                <p>Counted quantity: {line.countedQty ?? "Unknown"}</p>
                <p>Reason: {reason ? reasonLabels[reason] : "Not recorded"}</p>
              </>
            ) : null}
            <p>Counter: {line.countedBy?.name ?? count.assignedTo.name}</p>
          </div>
        ),
      });
    const onError = (e: Error) => setError(e.message);
    if (kind === "approve") {
      if (!reason) {
        setError("Choose a reason.");
        return;
      }
      approve.mutate({ lineId: line.id, reason }, { onSuccess, onError });
    } else recount.mutate(line.id, { onSuccess, onError });
  };
  return (
    <>
      <div className="bg-primary text-on-primary">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <p className="font-semibold">
              {kind === "approve" ? "Stock will change by" : "Count this shelf again"}
            </p>
            <p className="text-display-xl">
              {kind === "approve" ? getDifferenceLabel(line) : line.shelf.code}
            </p>
          </div>
          <ProductTile name={line.product.name} />
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        <LineFacts line={line} />
        {kind === "approve" ? (
          <div className="flex flex-wrap gap-2">
            {countReasons.map((r) => (
              <button
                type="button"
                key={r}
                aria-pressed={reason === r}
                className={cn(
                  "rounded-full px-3 py-2 text-body-sm",
                  reason === r ? "bg-primary-soft text-primary-text" : "bg-surface-soft",
                )}
                onClick={() => setReason(r)}
              >
                {reasonLabels[r]}
              </button>
            ))}
          </div>
        ) : null}
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose}>
          Back
        </BaseButton>
        <BaseButton isLoading={approve.isPending || recount.isPending} onClick={run}>
          {kind === "approve" ? "Approve correction" : "Ask for recount"}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
