"use client";

import { ArrowLeftRight, Plus } from "lucide-react";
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
import { formatCount } from "@/lib/formatNumber";
import {
  useCreateTransfer,
  useReceiveTransfer,
  useTransferCommand,
  useTransferSuggestions,
  useTransfers,
} from "../services/transfers.service.hooks";
import type { TReceiveInput, TTransfer, TTransferFormValues } from "../transfers.types";
import { NewTransferDialog } from "./NewTransferDialog";
import { ReceiveTransferDialog } from "./ReceiveTransferDialog";
import { TransferDetailsPanel } from "./TransferDetailsPanel";
import { TransferSuggestion } from "./TransferSuggestion";
import { TransfersTable } from "./TransfersTable";

const HEADER = {
  title: "Transfers",
  description:
    "Move stock between warehouses. Pieces in transit belong to neither warehouse until they are received.",
};

type TTransfersSectionProps = {
  companySlug: string;
  canManage: boolean;
};

export function TransfersSection(props: TTransfersSectionProps) {
  const { companySlug, canManage } = props;
  const transfersQuery = useTransfers();
  const suggestionsQuery = useTransferSuggestions(canManage);
  const create = useCreateTransfer();
  const [selectedId, setSelectedId] = useState("");
  const [isNewOpen, setIsNewOpen] = useState(false);
  const [receiving, setReceiving] = useState<TTransfer | null>(null);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(true);
  const [createError, setCreateError] = useState("");

  if (transfersQuery.isPending) {
    return (
      <div className="flex flex-col gap-6" aria-busy="true">
        <PageHeader {...HEADER} />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }
  if (transfersQuery.isError) {
    const error = transfersQuery.error;
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => transfersQuery.refetch()} />;
  }

  const pages = transfersQuery.data.pages;
  const transfers = pages.flatMap((page) => page.data);
  const total = pages[pages.length - 1].meta?.total ?? transfers.length;
  const selected =
    transfers.find((item) => item.id === selectedId) ??
    transfers.find((item) => item.status === "RECEIVED_WITH_DIFFERENCE") ??
    transfers[0];
  const suggestion = suggestionsQuery.data?.[0];

  const handleSave = (values: TTransferFormValues) => {
    create.mutate(values, {
      onSuccess: () => {
        toast.success("Draft saved", {
          description: `${values.lines.length} ${values.lines.length === 1 ? "product" : "products"} ready to send`,
        });
        setIsNewOpen(false);
        setIsSuggestionOpen(values.source !== "SUGGESTION" && isSuggestionOpen);
        setCreateError("");
      },
      onError: (error) => setCreateError(error.message),
    });
  };

  const handleCreateFromSuggestion = () => {
    if (!suggestion) return;
    handleSave({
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
                setCreateError("");
                setIsNewOpen(true);
              }}
            >
              <Plus aria-hidden="true" />
              New transfer
            </Button>
          )
        }
      />

      {selected ? (
        <SelectedTransfer
          key={selected.id}
          transfer={selected}
          canManage={canManage}
          onReceive={setReceiving}
        />
      ) : (
        <div className="rounded-md border border-hairline bg-canvas">
          <EmptyState
            icon={ArrowLeftRight}
            title="No transfers yet"
            description="Create a draft to move stock to another warehouse."
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[2fr_1fr]">
        <section className="flex min-w-0 flex-col gap-3" aria-labelledby="all-transfers-heading">
          <h2 id="all-transfers-heading" className="text-title-md">
            All transfers
          </h2>
          <div className="rounded-md border border-hairline bg-canvas">
            <TransfersTable
              transfers={transfers}
              selectedId={selected?.id ?? ""}
              onSelect={setSelectedId}
            />
          </div>
          <InfiniteScrollFooter
            shown={transfers.length}
            total={total}
            onLoadMore={() => {
              if (!transfersQuery.isFetchingNextPage) void transfersQuery.fetchNextPage();
            }}
          />
        </section>
        {isSuggestionOpen && suggestion && (
          <TransferSuggestion
            title={`Move ${suggestion.product.name} to ${suggestion.toWarehouse.name}`}
            reason={`Batch ${suggestion.batch.batchNumber}${suggestion.batch.expiryDate ? ` expires on ${suggestion.batch.expiryDate}` : ""}. It sells about ${suggestion.dailySalesTo} a day in ${suggestion.toWarehouse.name} and ${suggestion.dailySalesFrom} a day in ${suggestion.fromWarehouse.name}, which has ${formatCount(suggestion.available)} available.`}
            saved={suggestion.suggestedQuantity}
            canManage={canManage}
            saving={create.isPending}
            onCreate={handleCreateFromSuggestion}
            onDismiss={() => setIsSuggestionOpen(false)}
          />
        )}
      </div>

      <NewTransferDialog
        open={isNewOpen}
        saving={create.isPending}
        serverError={createError}
        onSave={handleSave}
        onClose={() => setIsNewOpen(false)}
      />
      {receiving && (
        <ReceiveContainer
          key={receiving.id}
          transfer={receiving}
          onClose={() => setReceiving(null)}
        />
      )}
    </div>
  );
}

type TSelectedTransferProps = {
  transfer: TTransfer;
  canManage: boolean;
  onReceive: (transfer: TTransfer) => void;
};

// Keyed by the transfer, so the send and cancel mutations belong to the transfer on screen.
function SelectedTransfer(props: TSelectedTransferProps) {
  const { transfer, canManage, onReceive } = props;
  const command = useTransferCommand(transfer.id);

  const run = (command_: "send" | "cancel", message: string, description: string) =>
    command.mutate(command_, {
      onSuccess: () => toast.success(message, { description }),
      onError: (error) => toast.error(error.message),
    });

  return (
    <TransferDetailsPanel
      transfer={transfer}
      canManage={canManage}
      busy={command.isPending}
      onSend={(item) =>
        run(
          "send",
          "Marked as in transit",
          `${item.transferNumber} · the pieces now belong to neither warehouse`,
        )
      }
      onCancel={(item) => run("cancel", "Transfer cancelled", item.transferNumber)}
      onReceive={onReceive}
    />
  );
}

type TReceiveContainerProps = {
  transfer: TTransfer;
  onClose: () => void;
};

// The receive mutation needs the transfer id, so it lives with the dialog that knows it.
function ReceiveContainer(props: TReceiveContainerProps) {
  const { transfer, onClose } = props;
  const receive = useReceiveTransfer(transfer.id);
  const [serverError, setServerError] = useState("");

  const handleSave = (item: TTransfer, input: TReceiveInput) => {
    receive.mutate(input, {
      onSuccess: () => {
        const good = input.lines.reduce((sum, line) => sum + line.quantityGood, 0);
        const differs = good < item.items.reduce((sum, line) => sum + line.quantitySent, 0);
        toast.success(differs ? "Received with a difference" : "Transfer received", {
          description: `${item.transferNumber}: ${formatCount(good)} added to ${item.toWarehouse.name}${differs ? ", the owner is told" : ""}`,
        });
        onClose();
      },
      onError: (error) => setServerError(error.message),
    });
  };

  return (
    <ReceiveTransferDialog
      transfer={transfer}
      saving={receive.isPending}
      serverError={serverError}
      onSave={handleSave}
      onClose={onClose}
    />
  );
}
