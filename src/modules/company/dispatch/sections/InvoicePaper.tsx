import { Printer } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { PackArt } from "@/components/art/PackArt";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { compareMoney, formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TDeliveryOrder, TPaymentMethod } from "../dispatch.types";

// While printing, only the paper marked `data-print="sheet"` is visible, without the field.
const printCss = `@media print {
  body * { visibility: hidden; }
  [data-print="sheet"], [data-print="sheet"] * { visibility: visible; }
  [data-print="sheet"] { position: absolute; top: 0; left: 0; right: 0; border: 0; box-shadow: none; }
}`;

const paidLabels: Record<TPaymentMethod, string> = {
  CASH: "Paid in cash",
  BKASH: "Paid by bKash",
  NAGAD: "Paid by Nagad",
  BANK_TRANSFER: "Paid to the bank",
};

// The paper shows the numbers without "BDT"; the total below names the currency.
const plain = (value: string) => formatMoney(value).replace("BDT ", "");

type TInvoicePaperProps = {
  order: TDeliveryOrder;
  companyName: string;
  today: string;
  method: TPaymentMethod;
  paid: string;
  stillOwed: string;
  payUntil: string;
};

export function InvoicePaper(props: TInvoicePaperProps) {
  const { order, companyName, today, method, paid } = props;
  const { stillOwed, payUntil } = props;
  const invoice = order.invoices.find((item) => item.isCurrent);
  const address = order.deliveryAddress ?? order.shop.address ?? order.shop.area;
  const owes = compareMoney(stillOwed, "0") > 0;

  return (
    <Panel data-print="sheet" className="flex min-h-120 flex-col p-5 sm:p-8">
      <style>{printCss}</style>
      <div className="flex flex-wrap justify-between gap-3 border-b border-hairline-soft pb-4">
        <div>
          <p className="text-display-lg font-semibold">
            {invoice?.invoiceNumber ?? order.soNumber}
          </p>
          <p className="text-body-sm text-muted">
            {companyName}, {formatDate(today)}
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-title-sm font-semibold">{order.shop.name}</p>
          <p className="text-body-sm text-muted">{address}</p>
        </div>
      </div>
      <ul className="divide-y divide-hairline-soft">
        {order.items.map((item) => {
          const tone = toneOf(item.product.name);
          return (
            <li key={item.id} className="flex items-center gap-3 py-3">
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-sm",
                  tone.ground,
                )}
              >
                <PackArt kind={packKindOf(item.product.name)} className={cn("size-8", tone.art)} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-body-md break-words">{item.product.name}</span>
                <span className="text-body-sm text-muted tabular-nums">
                  {item.quantityOrdered} × {plain(item.unitSellingPrice)}
                </span>
              </span>
              <span className="text-title-sm font-semibold tabular-nums">
                {plain(item.lineTotal)}
              </span>
            </li>
          );
        })}
      </ul>
      <div
        className="flex min-h-44 flex-1 flex-wrap content-center justify-center gap-1 py-8"
        aria-hidden="true"
      >
        {order.items.map((item) => (
          <div key={item.id} className="flex flex-wrap justify-center gap-1">
            {Array.from({ length: Math.min(item.quantityOrdered, 96) }, (_, index) => (
              <PackArt
                key={index}
                kind={packKindOf(item.product.name)}
                className={cn("size-7", toneOf(item.product.name).art)}
              />
            ))}
            {item.quantityOrdered > 96 ? (
              <span className="text-caption-sm text-muted">+{item.quantityOrdered - 96}</span>
            ) : null}
          </div>
        ))}
      </div>
      <dl className="flex flex-col gap-3 border-t border-hairline-soft py-3 text-body-sm">
        <ShowIf condition={compareMoney(order.discountAmount, "0") > 0}>
          <div className="flex justify-between">
            <dt>Discount</dt>
            <dd className="tabular-nums">−{plain(order.discountAmount)}</dd>
          </div>
        </ShowIf>
        <div className="flex justify-between text-title-sm font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatMoney(order.totalAmount)}</dd>
        </div>
        <ShowIf condition={compareMoney(order.amountPaid, "0") > 0}>
          <div className="flex justify-between">
            <dt>Paid before</dt>
            <dd className="tabular-nums">{formatMoney(order.amountPaid)}</dd>
          </div>
        </ShowIf>
      </dl>
      <div className="flex justify-between text-body-sm">
        <span className="text-muted">{paidLabels[method]}</span>
        <strong>{formatMoney(paid)}</strong>
      </div>
      <div className="mt-4 flex items-end justify-between gap-3 border-t border-hairline-soft pt-4">
        <span className="text-title-md font-semibold">Still owed</span>
        <span className="text-title-md font-semibold tabular-nums">{formatMoney(stillOwed)}</span>
      </div>
      <ShowIf condition={owes}>
        <p className="pt-3 text-body-sm text-muted">To pay until {formatDate(payUntil)}</p>
      </ShowIf>
      {!owes ? <p className="pt-3 text-body-sm text-muted">Nothing is owed</p> : null}
      <div className="mt-5 flex justify-end print:hidden">
        <BaseButton variant="secondary" onClick={() => window.print()}>
          <Printer />
          Print
        </BaseButton>
      </div>
    </Panel>
  );
}
