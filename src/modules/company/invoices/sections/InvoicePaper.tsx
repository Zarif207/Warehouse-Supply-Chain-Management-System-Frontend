import { ProductTile } from "@/components/art/ProductTile";
import { PackArt } from "@/components/art/PackArt";
import { packKindOf, toneOf } from "@/lib/packArt";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { formatDate, formatDayMonth } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";
import type { TInvoiceDetail, TOrderMoney, TShopPayment } from "../invoices.types";
import {
  dhakaDay,
  isClosedOrder,
  isPositive,
  openAmount,
  paidHow,
  paymentsForOrder,
  plural,
} from "../money";

type TInvoicePaperProps = {
  invoice: TInvoiceDetail;
  // The day to pay, which is set at delivery, and what was paid. Names, lines and prices are the
  // copy stored with the invoice.
  order: TOrderMoney | undefined;
  payments: TShopPayment[] | undefined;
};

export function InvoicePaper(props: TInvoicePaperProps) {
  const { invoice, order, payments } = props;
  // A replaced or closed invoice, or payments that cannot be read, show the stored totals.
  const live =
    order && payments && invoice.isCurrent && !isClosedOrder(order.status) ? order : null;
  const contact = [invoice.companyPhone, invoice.companyEmail].filter(Boolean).join(" · ");
  const signed = [
    invoice.enteredBy ? `Entered by ${invoice.enteredBy.name}` : "",
    invoice.confirmedBy ? `confirmed by ${invoice.confirmedBy.name}` : "",
    invoice.deliveredBy ? `delivered by ${invoice.deliveredBy.name}` : "",
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <article className="flex flex-col h-full gap-5 bg-canvas p-5 text-body-sm sm:p-7">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline-soft pb-4">
        <div className="flex min-w-0 gap-3">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary-soft text-micro font-semibold text-primary-text"
          >
            {getInitials(invoice.companyName)}
          </span>
          <div className="min-w-0">
            <p className="text-title-sm">{invoice.companyName}</p>
            <p className="text-muted">{invoice.companyAddress}</p>
            <p className="break-words text-muted">{contact}</p>
          </div>
        </div>
        <div className="ml-auto text-right">
          <p className="text-muted">Invoice</p>
          <p className="text-display-sm">{invoice.invoiceNumber}</p>
          <ShowIf condition={invoice.revisionNo > 1}>
            <p className="font-semibold">Version {invoice.revisionNo}</p>
          </ShowIf>
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="col-span-2 sm:col-span-1">
          <dt className="text-muted">For</dt>
          <dd className="font-semibold">{invoice.shopName}</dd>
          <dd>{invoice.shopAddress}</dd>
          <dd>{invoice.shopPhone}</dd>
        </div>
        <div>
          <dt className="text-muted">Date</dt>
          <dd className="font-semibold">{formatDate(dhakaDay(invoice.createdAt))}</dd>
          <dd>Order {invoice.salesOrder.soNumber}</dd>
        </div>
        <div>
          <dt className="text-muted">Pay by</dt>
          <dd className="font-semibold">
            {order?.dueDate ? formatDate(order.dueDate) : "Set at delivery"}
          </dd>
          <dd>{plural(invoice.paymentTermsDays, "day")} after delivery</dd>
        </div>
      </dl>

      <table className="w-full tabular-nums">
        <thead className="text-muted">
          <tr className="border-b border-hairline text-left">
            <th scope="col" className="py-2 font-normal">
              Product
            </th>
            <th scope="col" className="py-2 pl-2 text-right font-normal">
              Pieces
            </th>
            <th scope="col" className="py-2 pl-2 text-right font-normal">
              Price
            </th>
            <th scope="col" className="py-2 pl-2 text-right font-normal">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item) => (
            <tr key={item.id} className="border-b border-hairline-soft align-top">
              <td className="py-2 break-words">
                <div className="flex items-center gap-2">
                  <ProductTile name={item.productName} className="hidden size-10 sm:flex" />
                  <div className="min-w-0">
                    <span className="block font-semibold">{item.productName}</span>
                    <span className="block text-muted">{item.sku}</span>
                    <ShowIf condition={Boolean(item.batchNumbers)}>
                      <span className="block text-muted">Batch {item.batchNumbers}</span>
                    </ShowIf>
                    <ShowIf condition={Boolean(item.returnNote)}>
                      <span className="block text-warning">{item.returnNote}</span>
                    </ShowIf>
                    <div className="flex flex-wrap items-center">
                      {Array.from({ length: Math.min(10, item.quantity) }, (_, i) => (
                        <PackArt
                          key={i}
                          kind={packKindOf(item.productName)}
                          className={`size-4 ${toneOf(item.productName).art}`}
                        />
                      ))}
                      {item.quantity > 10 ? (
                        <span className="text-caption-sm text-muted">+{item.quantity - 10}</span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </td>
              <td className="py-2 pl-2 text-right">{item.quantity}</td>
              <td className="py-2 pl-2 text-right">{plain(item.unitPrice)}</td>
              <td className="py-2 pl-2 text-right">{plain(item.lineTotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="ml-auto flex w-full max-w-72 flex-col gap-2 tabular-nums">
        <ShowIf condition={isPositive(invoice.discountAmount)}>
          <Row label="Subtotal" value={formatMoney(invoice.subtotalAmount)} />
          <Row label="Discount" value={`− ${formatMoney(invoice.discountAmount)}`} />
        </ShowIf>
        <Row label="Total" value={formatMoney(invoice.totalAmount)} />
        {live ? (
          paymentsForOrder(payments ?? [], live.id).map(({ payment, amount }) => (
            <Row
              key={payment.id}
              label={`${payment.reversesPaymentId ? "Taken back" : paidHow(payment.method)}, ${formatDayMonth(payment.paidOn)}`}
              value={`${payment.reversesPaymentId ? "+" : "−"} ${formatMoney(amount.replace("-", ""))}`}
            />
          ))
        ) : (
          <Row label="Paid" value={formatMoney(invoice.paidAmount)} />
        )}
        <ShowIf condition={isPositive(invoice.previousDueAmount)}>
          <Row label="Earlier due" value={formatMoney(invoice.previousDueAmount)} />
        </ShowIf>
        <div className="flex justify-between gap-3 border-t border-hairline-soft pt-2 text-title-sm">
          <dt>{live ? "Still to pay" : "Total due"}</dt>
          <dd>
            {formatMoney(live ? openAmount(live.totalAmount, live.amountPaid) : invoice.dueAmount)}
          </dd>
        </div>
        <ShowIf condition={live !== null && isPositive(invoice.previousDueAmount)}>
          <Row label="Total due when made" value={formatMoney(invoice.dueAmount)} />
        </ShowIf>
      </dl>

      <p className="mt-auto pt-10 text-caption-sm text-muted">
        Prices include VAT.{signed ? ` ${signed}.` : ""}
      </p>
    </article>
  );
}

// The columns of the table are all BDT, so the word is left off.
function plain(amount: string) {
  return formatMoney(amount).replace("BDT ", "");
}

function Row(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
