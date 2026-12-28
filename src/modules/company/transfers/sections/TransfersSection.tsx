"use client";
import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductTile } from "@/components/art/ProductTile";
import { TruckMark } from "@/components/art/TruckMark";
import { FormError } from "@/components/form/FormField";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { getSentTotal } from "../transfers-calc";
import {
  useCreateTransfer,
  useTransferCommand,
  useTransferSuggestions,
  useTransfers,
} from "../services/transfers.service.hooks";
import type { TTransfer, TTransferSuggestion } from "../transfers.types";
import { NewTransferDialog } from "./NewTransferDialog";
import { ReceiveTransferDialog } from "./ReceiveTransferDialog";
import { TransferDetailsPanel } from "./TransferDetailsPanel";
import { TransferSuggestion } from "./TransferSuggestion";
import { TransfersTable } from "./TransfersTable";
import { TransferStatusBadge } from "./TransferStatusBadge";

const HEADER = { title: "Transfers", description: "Stock moving between your warehouses" };
export function TransfersSection({
  companySlug,
  canManage,
}: {
  companySlug: string;
  canManage: boolean;
}) {
  const query = useTransfers();
  const suggestions = useTransferSuggestions(canManage);
  const [isNewOpen, setNewOpen] = useState(false);
  const [showSuggestion, setShowSuggestion] = useState(true);
  const [accepted, setAccepted] = useState<TTransferSuggestion>();
  const [receiving, setReceiving] = useState<TTransfer>();
  const [command, setCommand] = useState<{ transfer: TTransfer; kind: "send" | "cancel" }>();
  const [selectedId, setSelectedId] = useState("");
  const [showAll, setShowAll] = useState(false);
  if (query.isPending)
    return (
      <div className="flex flex-col gap-5">
        <PageHeader {...HEADER} />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  if (query.isError && !query.data)
    return (
      <Panel>
        {isApiError(query.error) && query.error.kind === "forbidden" ? (
          <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
        ) : (
          <ErrorState error={query.error} onRetry={() => query.refetch()} />
        )}
      </Panel>
    );
  const transfers = query.data?.pages.flatMap((p) => p.data) ?? [];
  const total = query.data?.pages[0]?.meta?.total ?? transfers.length;
  const inTransit = transfers.filter((t) => t.status === "IN_TRANSIT");
  const drafts = transfers.filter((t) => t.status === "DRAFT");
  const before = transfers.filter((t) => t.status !== "IN_TRANSIT" && t.status !== "DRAFT");
  const selected = transfers.find((t) => t.id === selectedId);
  const suggestion = suggestions.data?.[0];
  const card = (transfer: TTransfer) => (
    <TransferDetailsPanel
      key={transfer.id}
      transfer={transfer}
      canManage={canManage}
      busy={false}
      onSend={(t) => setCommand({ transfer: t, kind: "send" })}
      onCancel={(t) => setCommand({ transfer: t, kind: "cancel" })}
      onReceive={setReceiving}
    />
  );
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        {...HEADER}
        actions={
          canManage ? (
            <BaseButton variant="secondary" onClick={() => setNewOpen(true)}>
              New transfer
            </BaseButton>
          ) : undefined
        }
      />
      {showSuggestion && suggestion ? (
        <TransferSuggestion
          suggestion={suggestion}
          onDismiss={() => setShowSuggestion(false)}
          onCreate={() => setAccepted(suggestion)}
        />
      ) : null}
      <div className="grid items-stretch gap-4 xl:grid-cols-3">
        <Panel className="flex flex-col gap-4 p-4">
          <h2 className="text-title-md">On the way</h2>
          {inTransit.length ? inTransit.map(card) : <EmptyState title="Nothing on the way" />}
        </Panel>
        <Panel className="flex flex-col gap-4 p-4">
          <h2 className="text-title-md">Not sent yet</h2>
          {drafts.length ? drafts.map(card) : <EmptyState title="No drafts waiting" />}
        </Panel>
        <Panel className="flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-title-md">Before</h2>
            <BaseButton variant="secondary" size="sm" onClick={() => setShowAll((prev) => !prev)}>
              {showAll ? "Hide table" : `See all ${total}`}
            </BaseButton>
          </div>
          {before.length ? (
            before.slice(0, 5).map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => {
                  setSelectedId(t.id);
                  setShowAll(true);
                }}
                className="flex items-center justify-between gap-2 rounded-md px-3 py-3 text-left shadow-card hover:bg-surface-soft"
              >
                <div>
                  <p className="font-semibold">{t.transferNumber}</p>
                  <p className="text-caption-sm text-muted">
                    {t.fromWarehouse.name} to {t.toWarehouse.name}
                  </p>
                  <p className="text-caption-sm text-muted">
                    {formatDate(t.createdAt.slice(0, 10))}, {getSentTotal(t)} pieces
                  </p>
                </div>
                <TransferStatusBadge status={t.status} isSuggested={t.source === "SUGGESTION"} />
              </button>
            ))
          ) : (
            <EmptyState icon={ArrowLeftRight} title="No earlier transfers" />
          )}
        </Panel>
      </div>
      {showAll ? (
        <Panel className="overflow-hidden">
          <h2 className="p-4 text-title-md">All transfers</h2>
          <TransfersTable transfers={transfers} selectedId={selectedId} onSelect={setSelectedId} />
          {selected ? <div className="p-4">{card(selected)}</div> : null}
          <InfiniteScrollFooter
            shown={transfers.length}
            total={total}
            onLoadMore={() => {
              if (query.hasNextPage && !query.isFetchingNextPage) void query.fetchNextPage();
            }}
          />
        </Panel>
      ) : null}
      <NewTransferDialog open={isNewOpen} onClose={() => setNewOpen(false)} />
      {receiving ? (
        <ReceiveTransferDialog
          key={receiving.id}
          transfer={receiving}
          onClose={() => setReceiving(undefined)}
        />
      ) : null}
      {command ? (
        <MultipageModal
          open
          onOpenChange={(open) => !open && setCommand(undefined)}
          initialPageId="confirm"
        >
          <MultipageModal.Page
            id="confirm"
            title={`${command.kind === "send" ? "Send" : "Cancel"} ${command.transfer.transferNumber}?`}
          >
            <TransferCommand {...command} />
          </MultipageModal.Page>
          {successErrorModalPages()}
        </MultipageModal>
      ) : null}
      {accepted ? (
        <MultipageModal
          open
          onOpenChange={(open) => {
            if (!open) setAccepted(undefined);
          }}
          initialPageId="confirm"
        >
          <MultipageModal.Page id="confirm" title="Make this transfer?">
            <SuggestionQuestion suggestion={accepted} onSaved={() => setShowSuggestion(false)} />
          </MultipageModal.Page>
          {successErrorModalPages()}
        </MultipageModal>
      ) : null}
    </div>
  );
}
function TransferCommand({ transfer, kind }: { transfer: TTransfer; kind: "send" | "cancel" }) {
  const { goTo, requestClose } = useMultipageModalSelector();
  const mutation = useTransferCommand(transfer.id);
  const [error, setError] = useState("");
  return (
    <>
      <MultipageModal.Body>
        <div className="flex flex-col gap-3 rounded-md bg-primary p-5 text-on-primary">
          <p className="text-display-md">{getSentTotal(transfer)} pieces</p>
          <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-28" />
          <p>
            {transfer.fromWarehouse.name} to {transfer.toWarehouse.name}
          </p>
        </div>
        <p className="text-body-sm">
          {kind === "send"
            ? "Stock will leave the first warehouse and remain in transit until counted at the destination."
            : "Cancel the draft? No goods have left."}
        </p>
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose}>
          Go back
        </BaseButton>
        <BaseButton
          isLoading={mutation.isPending}
          onClick={() =>
            mutation.mutate(kind, {
              onSuccess: () =>
                goTo(MODAL_KEYS.success, {
                  title: kind === "send" ? "Marked as on the way" : "Transfer cancelled",
                  message: transfer.transferNumber,
                }),
              onError: (e) => setError(e.message),
            })
          }
        >
          {kind === "send" ? "Send it" : "Cancel transfer"}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
function SuggestionQuestion({
  suggestion,
  onSaved,
}: {
  suggestion: TTransferSuggestion;
  onSaved: () => void;
}) {
  const { goTo, requestClose } = useMultipageModalSelector();
  const mutation = useCreateTransfer();
  const [error, setError] = useState("");
  return (
    <>
      <MultipageModal.Body>
        <div className="flex items-center gap-3">
          <ProductTile name={suggestion.product.name} />
          <div>
            <p className="font-semibold">{suggestion.product.name}</p>
            <p>
              {suggestion.suggestedQuantity} pieces, {suggestion.fromWarehouse.name} to{" "}
              {suggestion.toWarehouse.name}
            </p>
          </div>
        </div>
        <p className="text-body-sm text-muted">This saves a draft only.</p>
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose}>
          Cancel
        </BaseButton>
        <BaseButton
          isLoading={mutation.isPending}
          onClick={() =>
            mutation.mutate(
              {
                fromWarehouseId: suggestion.fromWarehouse.id,
                toWarehouseId: suggestion.toWarehouse.id,
                source: "SUGGESTION",
                lines: [
                  {
                    productId: suggestion.product.id,
                    batchId: suggestion.batch.id,
                    quantitySent: suggestion.suggestedQuantity,
                  },
                ],
              },
              {
                onSuccess: () => {
                  onSaved();
                  goTo(MODAL_KEYS.success, {
                    title: "Draft saved",
                    message: "Nothing has left the warehouse yet.",
                  });
                },
                onError: (e) => setError(e.message),
              },
            )
          }
        >
          Save draft
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
