import type { RefObject } from "react";
import { PackArt } from "@/components/art/PackArt";
import { TextField } from "@/components/form/FormField";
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
  amount: string;
  amountError: string;
  amountRef: RefObject<HTMLDivElement | null>;
  onAmount: (value: string) => void;
  stillOwed: string;
  payUntil: string;
};

export function InvoicePaper(props: TInvoicePaperProps) {
  const { order, companyName, today, method, amount, amountError, amountRef } = props;
  const { onAmount, stillOwed, payUntil } = props;
  const invoice = order.invoices.find((item) => item.isCurrent);
  const address = order.deliveryAddress ?? order.shop.address ?? order.shop.area;
  const owes = compareMoney(stillOwed, "0") > 0;

  return (
    <Panel data-print="sheet" className="flex flex-col p-5 shadow-float sm:p-10">
      <style>{printCss}</style>
      <div className="flex flex-wrap justify-between gap-3 border-b-2 border-ink pb-4">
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
      <dl className="flex flex-col gap-1 border-t border-hairline-soft py-3 text-body-sm">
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
      <div ref={amountRef} className="print:hidden">
        <TextField
          label={paidLabels[method]}
          unit="BDT"
          inputMode="decimal"
          autoComplete="off"
          value={amount}
          onChange={onAmount}
          error={amountError}
        />
      </div>
      <div className="mt-4 flex items-end justify-between gap-3 border-t-2 border-ink pt-4">
        <span className="text-title-md font-semibold">Still owed</span>
        <span className="text-display-xl font-bold tabular-nums">{formatMoney(stillOwed)}</span>
      </div>
      <ShowIf condition={owes}>
        <p className="pt-3 text-body-sm text-muted">To pay until {formatDate(payUntil)}</p>
      </ShowIf>
    </Panel>
  );
}
