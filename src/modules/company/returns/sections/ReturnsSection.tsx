"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/formatDate";
import { demoReturnRate } from "../returns.demo";
import { isInQuarantine } from "../returns-summary";
import type { TReturn, TReturnFormValues } from "../returns.types";
import { ReturnDecisionForm } from "./ReturnDecisionForm";
import { ReturnFormDialog } from "./ReturnFormDialog";
import { ReturnsList } from "./ReturnsList";
import { ReturnsSummary } from "./ReturnsSummary";

type TReturnsSectionProps = {
  initialReturns: TReturn[];
};

export function ReturnsSection(props: TReturnsSectionProps) {
  const { initialReturns } = props;
  const [returns, setReturns] = useState(initialReturns);
  const [selectedId, setSelectedId] = useState(initialReturns[0]?.id ?? "");
  const [recording, setRecording] = useState(false);

  const selected = returns.find((item) => item.id === selectedId) ?? returns[0];

  const handleSaveDecisions = (updated: TReturn) => {
    setReturns((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    toast.success(`${updated.number} decided`, {
      description: "Put back pieces are available again. Disposed pieces count as a loss.",
    });
  };

  const handleRecord = (values: TReturnFormValues) => {
    const latest = Math.max(...returns.map((item) => Number(item.number.slice(4))));
    const number = `RET-${String(latest + 1).padStart(3, "0")}`;
    const created: TReturn = {
      id: `r-${Date.now()}`,
      number,
      shopName: values.shopName,
      orderNumber: values.orderNumber,
      date: "2026-12-17",
      shopMoney: "off_due",
      lines: [
        {
          id: "l-1",
          productName: values.productName,
          batch: "—",
          quantity: values.quantity,
          reason: values.reason,
          decision: "",
          shelf: "To be chosen",
          sellPrice: 0,
          buyPrice: 0,
          goodWhenReceived: true,
        },
      ],
    };
    setReturns((current) => [created, ...current]);
    setSelectedId(created.id);
    setRecording(false);
    toast.success(`${number} recorded`, { description: "The pieces are in quarantine." });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <Button onClick={() => setRecording(true)}>
          <Plus aria-hidden="true" />
          Record a return
        </Button>
      </div>
      <ReturnsSummary returns={returns} returnRate={demoReturnRate} />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        <ReturnsList returns={returns} selectedId={selected.id} onSelect={setSelectedId} />
        <section
          aria-label={`Return ${selected.number}`}
          className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6"
        >
          <div className="flex flex-col gap-1">
            <h2 className="text-title-md">{selected.number}</h2>
            <p className="text-body-sm text-muted">
              {selected.shopName} · {selected.orderNumber} · {formatDate(selected.date)} ·{" "}
              {isInQuarantine(selected) ? "in quarantine" : "decided"}
            </p>
          </div>
          <ReturnDecisionForm
            key={`${selected.id}-${isInQuarantine(selected)}`}
            item={selected}
            onSave={handleSaveDecisions}
          />
        </section>
      </div>
      <ReturnFormDialog
        key={String(recording)}
        open={recording}
        onSave={handleRecord}
        onClose={() => setRecording(false)}
      />
    </div>
  );
}
