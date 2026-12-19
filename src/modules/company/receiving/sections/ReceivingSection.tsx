"use client";

import { PackageCheck } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { summarizeReceipt, toCount } from "../receiving-calc";
import type { TArrival, TLineDraft } from "../receiving.types";
import { ArrivalQueue } from "./ArrivalQueue";
import { ReceiptForm } from "./ReceiptForm";

type TReceivingSectionProps = {
  initialArrivals: TArrival[];
};

export function ReceivingSection(props: TReceivingSectionProps) {
  const { initialArrivals } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const [arrivals, setArrivals] = useState(initialArrivals);
  const [selectedId, setSelectedId] = useState(initialArrivals[0]?.id ?? "");
  const [receiptCount, setReceiptCount] = useState(0);

  const selected = arrivals.find((arrival) => arrival.id === selectedId) ?? arrivals[0] ?? null;
  const lateCount = arrivals.filter((arrival) => arrival.tone === "late").length;

  const handleConfirm = (arrival: TArrival, drafts: Record<string, TLineDraft>) => {
    const summary = summarizeReceipt(arrival, drafts);
    const remaining = withRemaining(arrival, drafts);
    const number = `GRN-${222 + receiptCount}`;
    setReceiptCount((current) => current + 1);
    // A partly received order stays open for the missing pieces; a full one leaves the queue.
    setArrivals((current) =>
      remaining
        ? current.map((item) => (item.id === arrival.id ? remaining : item))
        : current.filter((item) => item.id !== arrival.id),
    );
    toast.success(`${number} saved`, {
      description: `${arrival.poNumber}: ${summary.good} good, ${summary.damaged} damaged`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Receiving"
        description="Check every delivery before it reaches a shelf."
        actions={
          <>
            <p className="text-body-sm text-muted">
              {arrivals.length} waiting{lateCount > 0 ? ` · ${lateCount} late` : ""}
            </p>
            <Button variant="secondary" size="sm" asChild>
              <Link href={`/workspace/${companySlug}/receiving/putaway`}>Putaway</Link>
            </Button>
          </>
        }
      />
      {selected ? (
        <>
          <ArrivalQueue arrivals={arrivals} selectedId={selected.id} onSelect={setSelectedId} />
          <ReceiptForm
            key={`${selected.id}-${receiptCount}`}
            arrival={selected}
            onConfirm={handleConfirm}
          />
        </>
      ) : (
        <div className="rounded-md border border-hairline bg-canvas">
          <EmptyState
            icon={PackageCheck}
            title="Nothing is waiting to be received"
            description="Accepted purchase orders show here when their goods are due."
          />
        </div>
      )}
    </div>
  );
}

// After a receipt the order expects only the pieces that are still missing. Damaged pieces do not
// count as delivered. Returns null when nothing is missing any more.
function withRemaining(arrival: TArrival, drafts: Record<string, TLineDraft>): TArrival | null {
  const lines = arrival.lines
    .map((line) => ({ ...line, expected: line.expected - toCount(drafts[line.id]?.good ?? "") }))
    .filter((line) => line.expected > 0);
  if (lines.length === 0) return null;
  const missing = lines.reduce((sum, line) => sum + line.expected, 0);
  return { ...arrival, note: `${missing} still expected`, lines };
}
