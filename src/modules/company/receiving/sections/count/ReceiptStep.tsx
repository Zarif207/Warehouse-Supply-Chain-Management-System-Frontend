import { Check, Printer, TriangleAlert, X } from "lucide-react";
import { useCallback, useState } from "react";
import { PackArt } from "@/components/art/PackArt";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { cn } from "@/lib/cn";
import { formatDate, formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TReceipt } from "@/modules/company/purchase-orders/purchase-orders.types";
import { compareWithOrder, countWord } from "../../receiving-calc";
import type { TArrival } from "../../receiving.types";
import { PrintSheet } from "../PrintSheet";
import { ProductMark } from "../ProductMark";
import { DeliveryBanner } from "@/components/art/DeliveryBanner";
import { ReceiptPaper } from "./ReceiptPaper";

// Packs in one card's row; the figures above it carry the real numbers.
const PACKS_IN_ROW = 18;
const DAMAGED_IN_ROW = 6;

type TReceiptStepProps = {
  receipt: TReceipt;
  arrival: TArrival;
  companyName: string;
  // What the good pieces add to the supplier's balance; null when prices are hidden.
  owed: string | null;
  base: string;
  onClose: () => void;
  onNextDelivery: () => void;
};

export function ReceiptStep(props: TReceiptStepProps) {
  const { receipt, arrival, companyName, owed, base, onClose, onNextDelivery } = props;
  const [isPrinting, setPrinting] = useState(false);
  const stopPrinting = useCallback(() => setPrinting(false), []);

  const good = receipt.items.reduce((sum, item) => sum + item.quantityGood, 0);
  const damaged = receipt.items.reduce((sum, item) => sum + item.quantityDamaged, 0);
  const expected = arrival.lines.reduce((sum, line) => sum + line.quantityOutstanding, 0);
  const missing = expected - good;

  // The button names the shelf only when everything good goes to one known place.
  const goodItems = receipt.items.filter((item) => item.quantityGood > 0);
  const productId = goodItems.every((item) => item.product.id === goodItems[0]?.product.id)
    ? goodItems[0]?.product.id
    : undefined;
  const shelf = arrival.lines.find((line) => line.product.id === productId)?.suggestedShelf;
  const putawayHref = `${base}/receiving/putaway${productId ? `?product=${productId}` : ""}`;

  const crate = receipt.items.flatMap((item) => {
    // With good pieces in the delivery, at least one of them stays in the crate.
    const bad = Math.min(item.quantityDamaged, item.quantityGood > 0 ? 4 : 5);
    return Array.from({ length: 5 }, (_, position) => ({
      name: item.product.name,
      isDamaged: position >= 5 - bad,
    }));
  });
  const facts = [
    { label: "Warehouse", value: receipt.warehouse.name },
    { label: "From", value: arrival.supplier.name },
    { label: "Order", value: receipt.purchaseOrder.poNumber },
    { label: "Received", value: formatMoment(receipt.receivedAt) },
    { label: "Counted by", value: receipt.receivedBy.name },
  ];

  return (
    <>
      <DeliveryBanner label="Good pieces in" figure={good} total={expected} crate={crate} />
      <MultipageModal.Body className="gap-4">
        <div className={cn("grid gap-4", receipt.items.length > 1 && "md:grid-cols-2")}>
          {receipt.items.map((item) => (
            <ItemCard key={item.id} item={item} items={receipt.items} arrival={arrival} />
          ))}
        </div>

        <div className="flex flex-col gap-3 rounded-md p-4 shadow-card">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {facts.map((fact) => (
              <div key={fact.label} className="min-w-0">
                <dt className="text-caption-sm text-muted">{fact.label}</dt>
                <dd className="text-caption font-semibold break-words">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {receipt.damageNote ? (
            <p className="text-caption break-words">
              <strong>Note:</strong> {receipt.damageNote}
            </p>
          ) : null}
        </div>

        <div className={cn("grid gap-4", good > 0 && "md:grid-cols-2")}>
          <ShowIf condition={good > 0}>
            <div className="flex flex-col gap-2 rounded-md p-4 shadow-card">
              <p className="text-title-sm">Next</p>
              <p className="text-body-sm text-muted">
                {countWord(good, "piece")} wait in the receiving area. Nobody can sell them until
                they are on a shelf.
              </p>
            </div>
          </ShowIf>
          <div className="flex flex-col gap-2 rounded-md p-4 shadow-card">
            <p className="text-title-sm">
              {missing > 0
                ? `${arrival.supplier.name} owes ${countWord(missing, "piece")}`
                : "Everything that was expected has arrived"}
            </p>
            <ShowIf condition={missing > 0}>
              <p className="text-body-sm text-muted">The order stays open.</p>
            </ShowIf>
            <ShowIf condition={damaged > 0}>
              <p className="text-body-sm text-muted">
                {countWord(damaged, "damaged piece")} went to quarantine. The owner or a manager
                decides what happens with them.
              </p>
            </ShowIf>
            {owed && good > 0 ? (
              <p className="text-body-sm text-muted">
                {formatMoney(owed)} is now owed to {arrival.supplier.name} for the good pieces.
              </p>
            ) : null}
          </div>
        </div>
      </MultipageModal.Body>
      <MultipageModal.Footer className="sm:justify-end sm:*:flex-none">
        <BaseButton variant="secondary" onClick={() => setPrinting(true)}>
          <Printer aria-hidden="true" />
          Print
        </BaseButton>
        <BaseButton variant={good > 0 ? "secondary" : "primary"} onClick={onNextDelivery}>
          Next delivery
        </BaseButton>
        <ShowIf condition={good > 0}>
          <BaseButton asChild>
            {/* Closed first: the page behind keeps its state when the next one opens. */}
            <Link href={putawayHref} onClick={onClose}>
              {shelf
                ? `Put ${formatCount(good)} on shelf ${shelf.code}`
                : `Put ${formatCount(good)} on a shelf`}
            </Link>
          </BaseButton>
        </ShowIf>
      </MultipageModal.Footer>
      <ShowIf condition={isPrinting}>
        <PrintSheet onDone={stopPrinting}>
          <ReceiptPaper receipt={receipt} arrival={arrival} companyName={companyName} />
        </PrintSheet>
      </ShowIf>
    </>
  );
}

type TItemCardProps = {
  item: TReceipt["items"][number];
  // Every row of the receipt: one product can have two batches.
  items: TReceipt["items"];
  arrival: TArrival;
};

function ItemCard(props: TItemCardProps) {
  const { item, items, arrival } = props;
  const sameLine = items.filter((row) => row.purchaseOrderItemId === item.purchaseOrderItemId);
  const line = arrival.lines.find((row) => row.purchaseOrderItemId === item.purchaseOrderItemId);
  // The expected number is written once for a product, on its first batch.
  const expected =
    line && sameLine[0]?.id === item.id ? formatCount(line.quantityOutstanding) : null;
  const compared = line
    ? compareWithOrder(
        sameLine.reduce((sum, row) => sum + row.quantityArrived, 0),
        line,
        arrival.status === "PARTLY_RECEIVED",
      )
    : null;
  const isFine = item.quantityDamaged === 0 && (compared?.isSame ?? true);
  const bad = Math.min(item.quantityDamaged, DAMAGED_IN_ROW);
  const good = Math.min(item.quantityGood, PACKS_IN_ROW - bad);
  const tone = toneOf(item.product.name);
  const figures = [
    ...(expected
      ? [{ label: arrival.status === "ACCEPTED" ? "Ordered" : "Expected", value: expected }]
      : []),
    { label: "Arrived", value: formatCount(item.quantityArrived) },
    { label: "Good", value: formatCount(item.quantityGood) },
    { label: "Damaged", value: formatCount(item.quantityDamaged) },
  ];

  return (
    <section className="flex min-w-0 flex-col gap-3 rounded-md p-4 shadow-card">
      <div className="flex min-w-0 items-center gap-3">
        <ProductMark name={item.product.name} className="size-11" artClassName="size-7" />
        <div className="min-w-0">
          <h3 className="text-title-sm break-words">{item.product.name}</h3>
          {item.batch ? (
            <p className="text-caption-sm text-muted">
              Batch {item.batch.batchNumber}
              {item.batch.expiryDate
                ? `, until ${formatDate(item.batch.expiryDate.slice(0, 10))}`
                : ""}
            </p>
          ) : null}
        </div>
      </div>
      <dl className="grid grid-cols-4 gap-2">
        {figures.map((figure) => (
          <div key={figure.label} className="flex flex-col-reverse">
            <dt className="text-caption-sm text-muted">{figure.label}</dt>
            <dd
              className={cn(
                "text-title-md tabular-nums",
                figure.label === "Damaged" && item.quantityDamaged > 0 && "text-error-strong",
              )}
            >
              {figure.value}
            </dd>
          </div>
        ))}
      </dl>
      <div
        aria-hidden="true"
        className="flex min-h-7 items-end gap-1 overflow-hidden border-b border-hairline-soft pb-1"
      >
        {Array.from({ length: good }, (_, position) => (
          <PackArt
            key={position}
            kind={packKindOf(item.product.name)}
            className={cn("size-4", tone.art)}
          />
        ))}
        {Array.from({ length: bad }, (_, position) => (
          <span
            key={position}
            className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-error-strong text-on-primary"
          >
            <X className="size-3" />
          </span>
        ))}
      </div>
      <p
        className={cn(
          "flex items-center gap-2 text-caption-sm",
          isFine ? "text-success" : "text-warning",
        )}
      >
        {isFine ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <TriangleAlert className="size-4" aria-hidden="true" />
        )}
        {item.quantityDamaged > 0
          ? `${countWord(item.quantityDamaged, "damaged piece")} went to quarantine`
          : compared?.text}
      </p>
    </section>
  );
}
