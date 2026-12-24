"use client";

import { PackageCheck } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { buildReceiptValues, summarizeReceipt } from "../receiving-calc";
import type { TArrival, TPartDraft } from "../receiving.types";
import { useArrivals, useCreateReceipt } from "../services/receiving.service.hooks";
import { ArrivalQueue } from "./ArrivalQueue";
import { ReceiptForm } from "./ReceiptForm";

export function ReceivingSection() {
  const { companySlug } = useParams<{ companySlug: string }>();
  const arrivalsQuery = useArrivals();
  const [selectedId, setSelectedId] = useState("");
  const [receiptCount, setReceiptCount] = useState(0);

  const arrivals = arrivalsQuery.data ?? [];
  const selected =
    arrivals.find((arrival) => arrival.purchaseOrder.id === selectedId) ?? arrivals[0] ?? null;
  const lateCount = arrivals.filter((arrival) => arrival.lateDays > 0).length;
  const createReceipt = useCreateReceipt(selected?.purchaseOrder.id ?? "");

  const handleConfirm = (
    arrival: TArrival,
    drafts: Record<string, TPartDraft[]>,
    damageNote: string,
    idempotencyKey: string,
  ) => {
    const summary = summarizeReceipt(arrival, drafts);
    createReceipt.mutate(
      { values: buildReceiptValues(arrival, drafts, damageNote), idempotencyKey },
      {
        onSuccess: () => {
          // A new key for the next receipt: the form remounts.
          setReceiptCount((current) => current + 1);
          toast.success("Receipt saved", {
            description: `${arrival.purchaseOrder.poNumber}: ${summary.good} good, ${summary.damaged} damaged`,
          });
        },
        onError: (error) => {
          // 409: someone else booked this order first. The list reloads and shows what is left.
          if (isApiError(error) && error.kind === "conflict") {
            toast.error("This order changed", {
              description: "Someone else booked a delivery. Check what is still expected.",
            });
            setReceiptCount((current) => current + 1);
            return;
          }
          toast.error(error.message);
        },
      },
    );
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
      {arrivalsQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
      {arrivalsQuery.isError &&
        (isApiError(arrivalsQuery.error) && arrivalsQuery.error.kind === "forbidden" ? (
          <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
        ) : (
          <ErrorState
            message={arrivalsQuery.error.message}
            onRetry={() => arrivalsQuery.refetch()}
          />
        ))}
      {arrivalsQuery.isSuccess &&
        (selected ? (
          <>
            <ArrivalQueue
              arrivals={arrivals}
              selectedId={selected.purchaseOrder.id}
              onSelect={setSelectedId}
            />
            <ReceiptForm
              key={`${selected.purchaseOrder.id}-${receiptCount}`}
              arrival={selected}
              saving={createReceipt.isPending}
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
        ))}
    </div>
  );
}
