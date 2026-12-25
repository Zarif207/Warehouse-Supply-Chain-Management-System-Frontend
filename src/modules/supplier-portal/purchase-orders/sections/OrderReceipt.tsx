import { Printer } from "lucide-react";
import { useState } from "react";
import { UnderlineTabs } from "@/components/data-table/UnderlineTabs";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { CompanyMark } from "../../CompanyMark";
import { formatLongDay, goodOf, outstandingOf, piecesOf } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { ReceiptSums } from "./ReceiptSums";
import { ReceiptTable } from "./ReceiptTable";

type TOrderReceiptProps = {
  order: TPortalOrder;
  companyName: string;
  supplierName: string;
};

// What arrived, on paper (18.5). Printing keeps only the paper.
export function OrderReceipt(props: TOrderReceiptProps) {
  const { order, companyName, supplierName } = props;
  const { receipts, poNumber, deliverTo, promisedDeliveryDate } = order;
  const [chosen, setChosen] = useState("");
  // The newest delivery unless another tab is chosen.
  const receipt = receipts.find((item) => item.grnNumber === chosen) ?? receipts.at(-1);
  if (!receipt) return null;
  const isSeveral = receipts.length > 1;

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-5 lg:grid-cols-3 lg:items-start print:block">
      <article className="min-w-0 rounded-sm border border-hairline bg-canvas px-5 py-8 shadow-float sm:px-12 lg:col-span-2 print:border-0 print:p-0 print:shadow-none">
        <div className="flex flex-col gap-6">
          <ShowIf condition={isSeveral}>
            <div className="border-b border-hairline-soft print:hidden">
              <UnderlineTabs
                label="Deliveries"
                tabs={receipts.map((item) => ({ value: item.grnNumber, label: item.grnNumber }))}
                value={receipt.grnNumber}
                onChange={setChosen}
              />
            </div>
          </ShowIf>
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-display-xl">Receipt {receipt.grnNumber}</h1>
              <p className="text-body-sm text-muted">Order {poNumber}</p>
            </div>
            <div className="flex items-center gap-3">
              <CompanyMark name={companyName} className="size-12" />
              <div>
                <p className="text-title-sm font-semibold">{companyName}</p>
                <p className="text-body-sm text-muted">{deliverTo.name}</p>
              </div>
            </div>
          </header>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Fact label="From" value={supplierName} />
            <Fact
              label="Promised"
              value={promisedDeliveryDate ? formatLongDay(promisedDeliveryDate) : "No day"}
            />
            <Fact label="Arrived" value={formatMoment(receipt.receivedAt)} />
          </dl>
          <ShowIf condition={isSeveral}>
            <p className="text-body-sm">
              This delivery: {formatCount(receipt.quantityGood)} good,{" "}
              {formatCount(receipt.quantityDamaged)} broken. The table and the sum count all{" "}
              {receipts.length} deliveries.
            </p>
          </ShowIf>
          <ReceiptTable items={order.items} />
          <ReceiptSums order={order} companyName={companyName} />
        </div>
      </article>

      <aside className="flex flex-col gap-3 print:hidden">
        <OpenPieces order={order} companyName={companyName} />
        <BaseButton variant="secondary" onClick={() => window.print()}>
          <Printer aria-hidden="true" />
          Print or save as PDF
        </BaseButton>
        <Button asChild variant="secondary">
          <Link href="/portal/purchase-orders">All purchase orders</Link>
        </Button>
      </aside>
    </div>
  );
}

function Fact(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div className="min-w-0">
      <dt className="text-caption-sm text-muted">{label}</dt>
      <dd className="text-title-sm font-semibold break-words">{value}</dd>
    </div>
  );
}

// What is left of the order after this count.
function OpenPieces(props: { order: TPortalOrder; companyName: string }) {
  const { order, companyName } = props;
  const good = formatCount(goodOf(order));
  const open = formatCount(outstandingOf(order));

  let title = "Everything arrived";
  let text = `${companyName} took all ${good} pieces.`;
  if (order.status === "PARTLY_RECEIVED") {
    title = `${open} ${outstandingOf(order) === 1 ? "is" : "are"} still open`;
    text = `Bring ${open} new ones, or ${companyName} closes the order with ${good}.`;
  } else if (order.status === "CLOSED") {
    title = "The order is closed";
    text = `${companyName} took ${good} of ${formatCount(piecesOf(order))}. Nothing more is expected.`;
  }

  return (
    <Panel className="flex flex-col gap-2 px-6 py-5">
      <h2 className="text-display-sm">{title}</h2>
      <p className="text-body-sm text-muted">{text}</p>
    </Panel>
  );
}
