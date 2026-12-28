"use client";
import { useState } from "react";
import { ProductTile } from "@/components/art/ProductTile";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { formatDate, formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { joinMoves, movementLabels, shelfPlace } from "@/modules/company/inventory/inventory-calc";
import { ShelfArt } from "@/modules/company/inventory/sections/StockOverview";
import { PrintSheetStyle } from "@/modules/company/invoices/sections/PrintSheetStyle";
import { BatchStatusBadge } from "../BatchStatusBadge";
import type { TBatchJourney, TBatch } from "../batches.types";
import { BatchBlockModal } from "./BatchBlockModal";
import { RecallCard } from "./RecallCard";

const countOf = (count: number, word: string) =>
  `${formatCount(count)} ${count === 1 ? word : `${word}s`}`;

export function BatchDetailsSection({ journey, base }: { journey: TBatchJourney; base: string }) {
  const { batch, locations, recipients, movements, statusHistory } = journey;
  const [block, setBlock] = useState<TBatch>();
  const [recall, setRecall] = useState(false);
  const isBlocked = batch.status === "BLOCKED";
  const receipt = movements.find((m) => m.movementType === "RECEIVE");
  const receiptNumber = batch.firstGoodsReceipt?.grnNumber ?? receipt?.referenceNumber;
  const received = movements
    .filter((m) => m.movementType === "RECEIVE" && m.quantityDelta > 0)
    .reduce((sum, m) => sum + m.quantityDelta, 0);
  const returned = movements
    .filter((m) => m.movementType === "RETURN_TO_SUPPLIER" && m.quantityDelta < 0)
    .reduce((sum, m) => sum - m.quantityDelta, 0);
  const byWarehouse = new Map<string, typeof locations>();
  for (const l of locations)
    byWarehouse.set(l.warehouse.name, [...(byWarehouse.get(l.warehouse.name) ?? []), l]);
  const history = [
    // A move between shelves is written twice; one line tells it.
    ...joinMoves(movements).map(({ movement: m }) => ({
      id: m.id,
      date: m.createdAt,
      text: `${m.createdBy?.name ?? ""} ${movementLabels[m.movementType].toLowerCase()} ${countOf(Math.abs(m.quantityDelta), "piece")} ${m.referenceNumber ?? `${m.quantityDelta > 0 ? "into" : "out of"} ${shelfPlace(m.shelf)}`}`.trim(),
    })),
    ...statusHistory.map((c) => ({
      id: c.id,
      date: c.createdAt,
      text: `${c.changedBy?.name ?? ""} changed status to ${c.toStatus.toLowerCase()}${c.reason ? `: ${c.reason}` : ""}${c.releasedReservationCount ? `, ${countOf(c.releasedReservationCount, "reservation")} moved` : ""}`.trim(),
    })),
  ].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="flex flex-col gap-4">
      <PrintSheetStyle />
      <PageHeader
        title={`Batch ${batch.batchNumber}`}
        badge={<BatchStatusBadge batch={batch} />}
        description={`${batch.product.name}, from ${batch.supplier?.name ?? "opening stock"}${batch.expiryDate ? `, expires ${formatDate(batch.expiryDate)}` : ""}`}
        crumbs={[{ label: "Batches", href: `${base}/batches` }]}
        actions={
          <>
            <BaseButton variant="secondary" onClick={() => window.print()}>
              Print the list
            </BaseButton>
            <BaseButton
              variant={isBlocked ? "secondary" : "primary"}
              onClick={() => setBlock(batch)}
            >
              {isBlocked ? "Allow it again" : "Block this batch"}
            </BaseButton>
            {isBlocked && recipients.length ? (
              <BaseButton onClick={() => setRecall(true)}>Send the recall</BaseButton>
            ) : null}
          </>
        }
      />
      <Panel
        className={cn(
          "flex flex-wrap items-center gap-4 p-5",
          isBlocked && "bg-primary text-on-primary",
        )}
      >
        <ProductTile name={batch.product.name} className="size-12" />
        <div className="min-w-0 flex-1">
          <h2 className="text-title-md">
            {isBlocked
              ? `Blocked in every warehouse${batch.blockedBy ? ` by ${batch.blockedBy.name}` : ""}${batch.blockedAt ? ` on ${formatDate(batch.blockedAt)}` : ""}`
              : `${formatCount(batch.stock.onHand)} pieces on hand`}
          </h2>
          <p className={cn("text-body-sm", !isBlocked && "text-muted")}>
            {isBlocked
              ? `${batch.blockReason ?? "Blocked"}. The pieces stay on their shelves.`
              : `${receiptNumber ? `Received on ${receiptNumber}. ` : ""}${batch.isExpired ? "Expired, cannot be sold." : `${formatCount(batch.stock.available)} available, ${formatCount(batch.stock.reserved)} reserved, ${formatCount(batch.stock.quarantined)} in quarantine.`}`}
          </p>
        </div>
        <p className="text-display-lg">
          {formatCount(batch.stock.onHand)}{" "}
          <span className="text-body-sm">{isBlocked ? "held" : "in stock"}</span>
        </p>
      </Panel>
      <Panel className="p-5">
        <h2 className="text-title-md">
          Where it went{received ? `, ${formatCount(received)} pieces received` : ""}
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="flex flex-col items-center justify-center gap-3 rounded-md p-4 text-center shadow-card">
            <TruckMark first="fill-primary" second="fill-ink" wheel="stroke-ink" className="w-24" />
            <p className="font-semibold">{batch.supplier?.name ?? "Opening stock"}</p>
            <p className="text-display-sm">
              {returned}{" "}
              <span className="text-caption-sm text-muted">
                {returned === 1 ? "piece" : "pieces"} returned
              </span>
            </p>
          </div>
          {[...byWarehouse].map(([warehouse, rows]) => (
            <div
              key={warehouse}
              className="flex flex-col justify-center gap-2 rounded-md p-3 shadow-card"
            >
              {rows.map((l) => (
                <ShelfArt
                  key={l.stockBalanceId}
                  name={batch.product.name}
                  label={l.shelf.code}
                  count={l.onHand}
                  receiving={l.shelf.type === "RECEIVING"}
                />
              ))}
              <div className="text-center">
                <p className="font-semibold">{warehouse}</p>
                <p className="text-display-sm">
                  {formatCount(rows.reduce((sum, l) => sum + l.onHand, 0))}{" "}
                  <span className="text-caption-sm text-muted">
                    {rows.reduce((sum, l) => sum + l.onHand, 0) === 1 ? "piece" : "pieces"}
                  </span>
                </p>
              </div>
            </div>
          ))}
          {recipients.map((item) => (
            <div
              key={`${item.shop.id}-${item.salesOrder.id}`}
              className={cn(
                "flex flex-col items-center justify-center gap-2 rounded-md p-4 text-center shadow-card",
                isBlocked && "bg-primary-soft",
              )}
            >
              <ShopArt awning="text-primary" className="w-24" />
              <p className="font-semibold">{item.shop.name}</p>
              <p className="text-display-sm">
                {item.quantityKept}{" "}
                <span className="text-caption-sm text-muted">
                  {item.quantityKept === 1 ? "piece" : "pieces"}
                </span>
              </p>
              <p className="text-caption-sm text-muted">
                Kept of {item.quantitySent} on {item.salesOrder.soNumber}
              </p>
            </div>
          ))}
        </div>
        <div className="road mt-2 h-4 rounded-full" />
        {!locations.length && batch.stock.onHand > 0 ? (
          <p className="mt-2 text-caption-sm text-muted">
            Shelf details unavailable for this batch.
          </p>
        ) : null}
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel data-print="sheet" className="p-5">
          <h2 className="text-title-md">
            Shops that got it <span className="hidden print:inline"> · {batch.batchNumber}</span>
          </h2>
          {recipients.length ? (
            recipients.map((item) => (
              <div
                key={`${item.shop.id}-${item.salesOrder.id}`}
                className="flex flex-col gap-3 border-b border-hairline-soft py-4"
              >
                <div className="flex justify-between gap-2">
                  <div>
                    <p className="font-semibold">{item.shop.name}</p>
                    <p className="text-caption-sm text-muted">{item.shop.email ?? "No email"}</p>
                  </div>
                  <p className="font-semibold">{item.quantityKept} kept</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    className="text-body-sm text-muted hover:underline"
                    href={`${base}/sales-orders/${item.salesOrder.id}`}
                  >
                    Order {item.salesOrder.soNumber}
                  </Link>
                  {item.shop.phone ? (
                    <BaseButton data-print="skip" variant="secondary" size="sm" asChild>
                      <a href={`tel:${item.shop.phone}`}>Call {item.shop.phone}</a>
                    </BaseButton>
                  ) : null}
                </div>
              </div>
            ))
          ) : (
            <p className="py-4 text-body-sm text-muted">No recipient records available.</p>
          )}
        </Panel>
        <Panel className="p-5">
          <h2 className="text-title-md">History</h2>
          <ul className="mt-3 flex flex-col gap-3">
            {history.map((event) => (
              <li key={event.id} className="flex gap-2 text-body-sm">
                <span className="mt-1 size-2.5 shrink-0 rounded-full bg-primary-soft" />
                <div>
                  <p className="font-semibold">{event.text}</p>
                  <p className="text-caption-sm text-muted">{formatMoment(event.date)}</p>
                </div>
              </li>
            ))}
          </ul>
          {!history.length ? <p className="text-muted">No history available.</p> : null}
        </Panel>
      </div>
      {block ? (
        <BatchBlockModal
          batch={block}
          locations={locations}
          base={base}
          onClose={() => setBlock(undefined)}
        />
      ) : null}
      {recall ? (
        <RecallCard batch={batch} recipients={recipients} onClose={() => setRecall(false)} />
      ) : null}
    </div>
  );
}
