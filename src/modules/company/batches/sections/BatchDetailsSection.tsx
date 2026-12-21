"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { ReasonDialog } from "@/components/ReasonDialog";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { BatchStatusBadge } from "../BatchStatusBadge";
import type { TBatchBlockResult, TBatchJourney } from "../batches.types";
import { useBlockBatch } from "../services/batches.service.hooks";
import { RecallCard } from "./RecallCard";

type TBatchDetailsSectionProps = {
  journey: TBatchJourney;
  base: string;
};

export function BatchDetailsSection(props: TBatchDetailsSectionProps) {
  const { journey, base } = props;
  const { batch, locations, recipients, movements, statusHistory } = journey;
  const blockBatch = useBlockBatch(batch.id);
  const [dialog, setDialog] = useState<"block" | "unblock" | null>(null);
  const [shortOrders, setShortOrders] = useState<TBatchBlockResult["shortOrders"]>([]);

  const isBlocked = batch.status === "BLOCKED";
  const receipt = movements.find((movement) => movement.movementType === "RECEIVE");
  const receiptNumber = batch.firstGoodsReceipt?.grnNumber ?? receipt?.referenceNumber ?? null;
  const shelves = [...new Set(locations.map((location) => location.shelf.code))];
  const shopCount = recipients.length;
  const keptByShops = recipients.reduce((sum, item) => sum + item.quantityKept, 0);

  const handleConfirm = (reason: string) => {
    const blocked = dialog === "block";
    blockBatch.mutate(
      { blocked, reason },
      {
        onSuccess: (result) => {
          setDialog(null);
          setShortOrders(blocked ? (result?.shortOrders ?? []) : []);
          toast.success(blocked ? "Batch blocked" : "Batch unblocked", {
            description: batch.batchNumber,
          });
        },
        // A 409 means someone changed the batch first; the message says so.
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{batch.batchNumber}</h1>
            <BatchStatusBadge batch={batch} />
          </div>
          <p className="text-body-sm text-muted">
            <Link
              href={`${base}/products/${batch.product.id}`}
              className="text-ink hover:underline"
            >
              {batch.product.name}
            </Link>{" "}
            · {batch.supplier?.name ?? "Opening stock"}
            {receiptNumber && ` · received on ${receiptNumber}`}
            {batch.expiryDate && ` · expires ${formatDate(batch.expiryDate)}`}
          </p>
        </div>
        <Button
          variant={isBlocked ? "secondary" : "primary"}
          onClick={() => setDialog(isBlocked ? "unblock" : "block")}
        >
          {isBlocked ? "Unblock (needs a reason)" : "Block batch"}
        </Button>
      </div>

      {isBlocked && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          Blocked in every warehouse
          {batch.blockedBy && ` by ${batch.blockedBy.name}`}
          {batch.blockedAt && ` on ${formatDate(batch.blockedAt)}`}
          {batch.blockReason && ` · reason: ${batch.blockReason}`}. The pieces stay on their
          shelves, but nobody can pick or sell them.
        </p>
      )}
      {shortOrders.length > 0 && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-md border border-hairline bg-error-soft p-4 text-body-sm"
        >
          <span className="text-title-sm">Not enough stock in another batch for:</span>
          <ul className="flex flex-col gap-1">
            {shortOrders.map((order) => (
              <li key={order.id}>
                <Link
                  href={`${base}/sales-orders/${order.id}`}
                  className="text-title-sm hover:underline"
                >
                  {order.soNumber}
                </Link>{" "}
                · {order.shop.name} ·{" "}
                {order.lines
                  .map((line) => `${line.quantityShort} short of ${line.product.name}`)
                  .join(", ")}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li>
          <StatCard
            label="On hand"
            value={formatCount(batch.stock.onHand)}
            hint="In the building"
          />
        </li>
        <li>
          <StatCard
            label="Available"
            value={formatCount(batch.stock.available)}
            hint={`${formatCount(batch.stock.reserved)} reserved`}
          />
        </li>
        <li>
          <StatCard
            label="Quarantine"
            value={formatCount(batch.stock.quarantined)}
            hint="Damaged or returned"
          />
        </li>
        <li>
          <StatCard
            label="Kept by shops"
            value={formatCount(keptByShops)}
            hint={`${shopCount} ${shopCount === 1 ? "shop" : "shops"}`}
          />
        </li>
      </ul>

      <section aria-labelledby="journey-heading" className="flex flex-col gap-3">
        <h2 id="journey-heading" className="text-title-md">
          Journey of this batch
        </h2>
        <ol className="grid gap-3 md:grid-cols-4">
          <JourneyStep label="Supplier" value={batch.supplier?.name ?? "Opening stock"} />
          <JourneyStep
            label="Receiving"
            value={receiptNumber ?? "No receipt"}
            hint={receipt ? formatDate(receipt.createdAt) : undefined}
          />
          <JourneyStep
            label="Shelves"
            value={shelves.length > 0 ? shelves.join(" · ") : "None"}
            hint={locations[0]?.warehouse.name}
          />
          <JourneyStep
            label="Shops"
            value={`${shopCount} ${shopCount === 1 ? "shop" : "shops"}`}
            hint={`${formatCount(keptByShops)} pieces kept`}
          />
        </ol>
      </section>

      <section aria-labelledby="where-heading" className="flex flex-col gap-3">
        <h2 id="where-heading" className="text-title-md">
          Where it is now
        </h2>
        <div className="rounded-md border border-hairline bg-canvas">
          {locations.length === 0 ? (
            <p className="p-6 text-body-sm text-muted">No pieces of this batch are in stock.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Place</TableHead>
                  <TableHead className="text-right">On hand</TableHead>
                  <TableHead className="text-right">Reserved</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {locations.map((location) => (
                  <TableRow key={location.stockBalanceId}>
                    <TableCell>
                      {location.warehouse.name} · {location.shelf.type.toLowerCase()}{" "}
                      {location.shelf.code}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCount(location.onHand)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCount(location.reserved)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <section aria-labelledby="shops-heading" className="flex min-w-0 flex-col gap-3">
          <h2 id="shops-heading" className="text-title-md">
            Shops that received it
          </h2>
          <div className="rounded-md border border-hairline bg-canvas">
            {recipients.length === 0 ? (
              <p className="p-6 text-body-sm text-muted">No shop received this batch yet.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Shop</TableHead>
                    <TableHead>Order</TableHead>
                    <TableHead className="text-right">Kept</TableHead>
                    <TableHead>Recall contact</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recipients.map((item) => (
                    <TableRow key={`${item.shop.id}-${item.salesOrder.id}`}>
                      <TableCell>{item.shop.name}</TableCell>
                      <TableCell>
                        <Link
                          href={`${base}/sales-orders/${item.salesOrder.id}`}
                          className="hover:underline"
                        >
                          {item.salesOrder.soNumber}
                        </Link>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatCount(item.quantityKept)}
                        {item.quantityReturned > 0 && (
                          <span className="text-body-sm text-muted">
                            {" "}
                            of {formatCount(item.quantitySent)}
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {item.shop.email ?? `No email · call ${item.shop.phone ?? "(no phone)"}`}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </section>
        <RecallCard batch={batch} recipients={recipients} />
      </div>

      {statusHistory.length > 0 && (
        <section aria-labelledby="history-heading" className="flex flex-col gap-3">
          <h2 id="history-heading" className="text-title-md">
            Block history
          </h2>
          <ul className="flex flex-col gap-2 text-body-sm">
            {statusHistory.map((change) => (
              <li key={change.id}>
                {formatDate(change.createdAt)} · {change.fromStatus.toLowerCase()} to{" "}
                {change.toStatus.toLowerCase()}
                {change.changedBy && ` by ${change.changedBy.name}`}
                {change.reason && ` · ${change.reason}`}
                {change.releasedReservationCount > 0 &&
                  ` · ${change.releasedReservationCount} reservation moved to another batch`}
              </li>
            ))}
          </ul>
        </section>
      )}

      <ReasonDialog
        open={dialog !== null}
        title={`${dialog === "unblock" ? "Unblock" : "Block"} batch ${batch.batchNumber}?`}
        description={
          dialog === "unblock"
            ? "The batch can be picked and sold again. Write why it is safe."
            : "Nobody can pick or sell this batch in any warehouse. Reserved pieces move to another batch when there is one."
        }
        confirmLabel={dialog === "unblock" ? "Unblock batch" : "Block batch"}
        saving={blockBatch.isPending}
        onConfirm={handleConfirm}
        onClose={() => setDialog(null)}
      />
    </div>
  );
}

type TJourneyStepProps = { label: string; value: string; hint?: string };

function JourneyStep(props: TJourneyStepProps) {
  const { label, value, hint } = props;

  return (
    <li className="flex flex-col gap-1 rounded-md border border-hairline bg-canvas p-4">
      <span className="text-caption text-muted">{label}</span>
      <span className="text-title-sm">{value}</span>
      {hint && <span className="text-body-sm text-muted">{hint}</span>}
    </li>
  );
}
