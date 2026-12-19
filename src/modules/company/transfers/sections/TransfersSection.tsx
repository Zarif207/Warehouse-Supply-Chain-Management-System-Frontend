"use client";

import { ArrowLeftRight, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { formatCount } from "@/lib/formatNumber";
import { toCount } from "../transfers-calc";
import type {
  TReceiveDraft,
  TTransfer,
  TTransferFormValues,
  TTransferLine,
  TTransferStock,
} from "../transfers.types";
import { NewTransferDialog } from "./NewTransferDialog";
import { ReceiveTransferDialog } from "./ReceiveTransferDialog";
import { TransferDetailsPanel } from "./TransferDetailsPanel";
import { TransferSuggestion } from "./TransferSuggestion";
import { TransfersTable } from "./TransfersTable";

type TSuggestion = {
  stockId: string;
  quantity: number;
  fromWarehouse: string;
  toWarehouse: string;
  title: string;
  reason: string;
};

type TTransfersSectionProps = {
  initialTransfers: TTransfer[];
  stock: TTransferStock[];
  warehouses: string[];
  shelves: Record<string, string[]>;
  suggestion: TSuggestion;
  canManage: boolean;
  userName: string;
};

export function TransfersSection(props: TTransfersSectionProps) {
  const { initialTransfers, stock, warehouses, shelves, suggestion, canManage, userName } = props;
  const [transfers, setTransfers] = useState(initialTransfers);
  const [selectedId, setSelectedId] = useState(
    initialTransfers.find((item) => item.status === "received_with_difference")?.id ??
      initialTransfers[0]?.id ??
      "",
  );
  const [isNewOpen, setIsNewOpen] = useState(false);
  const [receiving, setReceiving] = useState<TTransfer | null>(null);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(true);

  const selected = transfers.find((item) => item.id === selectedId) ?? transfers[0];

  const nextNumber = () =>
    `TR-${Math.max(0, ...transfers.map((item) => Number(item.number.slice(3)))) + 1}`;

  const buildLines = (values: { stockId: string; quantity: number }[]): TTransferLine[] =>
    values.flatMap((entry, index) => {
      const item = stock.find((option) => option.id === entry.stockId);
      if (!item) return [];
      return {
        id: `l-${index + 1}`,
        productName: item.productName,
        sku: item.sku,
        batch: item.batch,
        quantity: entry.quantity,
        unitCost: item.unitCost,
        good: 0,
        damaged: 0,
        missing: 0,
        shelf: "",
      };
    });

  const addDraft = (values: TTransferFormValues, isSuggested: boolean) => {
    const created: TTransfer = {
      id: `tr-${Date.now()}`,
      number: nextNumber(),
      fromWarehouse: values.fromWarehouse,
      toWarehouse: values.toWarehouse,
      status: "draft",
      isSuggested,
      createdBy: userName,
      sentAt: "",
      receivedAt: "",
      receivedBy: "",
      vehicle: "",
      lines: buildLines(values.lines),
    };
    setTransfers((current) => [created, ...current]);
    setSelectedId(created.id);
    toast.success("Draft saved", {
      description: `${created.number} · ${created.fromWarehouse} → ${created.toWarehouse}`,
    });
  };

  const handleSave = (values: TTransferFormValues) => {
    addDraft(values, false);
    setIsNewOpen(false);
  };

  const handleCreateFromSuggestion = () => {
    addDraft(
      {
        fromWarehouse: suggestion.fromWarehouse,
        toWarehouse: suggestion.toWarehouse,
        lines: [{ stockId: suggestion.stockId, quantity: suggestion.quantity }],
      },
      true,
    );
    setIsSuggestionOpen(false);
  };

  const update = (id: string, changes: Partial<TTransfer>) =>
    setTransfers((current) =>
      current.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );

  const handleSend = (transfer: TTransfer) => {
    update(transfer.id, { status: "in_transit", sentAt: "Just now", vehicle: "Truck CT-44" });
    toast.success("Marked as in transit", {
      description: `${transfer.number} · the pieces now belong to neither warehouse`,
    });
  };

  const handleCancel = (transfer: TTransfer) => {
    update(transfer.id, { status: "cancelled" });
    toast.success("Transfer cancelled", { description: transfer.number });
  };

  const handleReceive = (transfer: TTransfer, drafts: Record<string, TReceiveDraft>) => {
    const lines = transfer.lines.map((line) => {
      const draft = drafts[line.id];
      return {
        ...line,
        good: toCount(draft.good),
        damaged: toCount(draft.damaged),
        missing: toCount(draft.missing),
        shelf: toCount(draft.good) > 0 ? draft.shelf : "",
      };
    });
    const differs = lines.some((line) => line.damaged + line.missing > 0);
    update(transfer.id, {
      status: differs ? "received_with_difference" : "received",
      receivedAt: "Just now",
      receivedBy: userName,
      lines,
    });
    setReceiving(null);
    const good = lines.reduce((sum, line) => sum + line.good, 0);
    toast.success(differs ? "Received with a difference" : "Transfer received", {
      description: `${transfer.number}: ${formatCount(good)} added to ${transfer.toWarehouse}${differs ? ", the owner is told" : ""}`,
    });
  };

  const suggestedStock = stock.find((item) => item.id === suggestion.stockId);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Transfers"
        description="Move stock between warehouses. Pieces in transit belong to neither warehouse until they are received."
        actions={
          canManage && (
            <Button onClick={() => setIsNewOpen(true)}>
              <Plus aria-hidden="true" />
              New transfer
            </Button>
          )
        }
      />

      {selected ? (
        <TransferDetailsPanel
          transfer={selected}
          canManage={canManage}
          onSend={handleSend}
          onCancel={handleCancel}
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
        </section>
        {isSuggestionOpen && suggestedStock && (
          <TransferSuggestion
            title={suggestion.title}
            reason={suggestion.reason}
            saved={suggestion.quantity}
            canManage={canManage}
            onCreate={handleCreateFromSuggestion}
            onDismiss={() => setIsSuggestionOpen(false)}
          />
        )}
      </div>

      <NewTransferDialog
        open={isNewOpen}
        warehouses={warehouses}
        stock={stock}
        onSave={handleSave}
        onClose={() => setIsNewOpen(false)}
      />
      <ReceiveTransferDialog
        transfer={receiving}
        shelves={receiving ? (shelves[receiving.toWarehouse] ?? []) : []}
        onSave={handleReceive}
        onClose={() => setReceiving(null)}
      />
    </div>
  );
}
