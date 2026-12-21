import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { formatMoney, compareMoney } from "@/lib/money";
import type { TInvoiceDetail } from "../invoices.types";

type TInvoiceDocumentProps = {
  invoice: TInvoiceDetail;
};

export function InvoiceDocument(props: TInvoiceDocumentProps) {
  const { invoice } = props;
  const hasDiscount = compareMoney(invoice.discountAmount, "0.00") === 1;

  return (
    <article className="flex flex-col gap-6 rounded-md border border-hairline bg-canvas p-6 sm:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div className="flex flex-col text-body-sm">
          <span className="text-title-md">{invoice.companyName}</span>
          <span className="text-muted">{invoice.companyAddress}</span>
          <span className="text-muted">
            {[invoice.companyPhone, invoice.companyEmail].filter(Boolean).join(" · ")}
          </span>
        </div>
        <div className="flex flex-col text-body-sm sm:text-right">
          <span className="text-title-md">INVOICE</span>
          <span>
            {invoice.invoiceNumber} · <strong>Version {invoice.revisionNo}</strong>
          </span>
          <span className="text-muted">
            Order {invoice.salesOrder.soNumber} · dated {formatDate(invoice.createdAt.slice(0, 10))}
          </span>
        </div>
      </header>

      <div className="grid gap-4 text-body-sm sm:grid-cols-2">
        <div className="flex flex-col">
          <span className="text-caption text-muted">Bill to</span>
          <strong>{invoice.shopName}</strong>
          <span className="text-muted">{invoice.shopAddress}</span>
          <span className="text-muted">{invoice.shopPhone}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-caption text-muted">Entered by · confirmed by</span>
          <span>
            {invoice.enteredBy?.name ?? "—"} · {invoice.confirmedBy?.name ?? "Not confirmed"}
          </span>
          {invoice.deliveredBy && (
            <>
              <span className="text-caption text-muted">Delivered by</span>
              <span>{invoice.deliveredBy.name}</span>
            </>
          )}
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead className="text-right">Qty</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoice.items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex flex-col">
                  <span>{item.productName}</span>
                  {item.returnNote && (
                    <span className="text-body-sm text-muted">{item.returnNote}</span>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-right tabular-nums">{item.quantity}</TableCell>
              <TableCell className="text-right tabular-nums">
                {formatMoney(item.unitPrice)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatMoney(item.lineTotal)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <dl className="ml-auto flex w-full max-w-sm flex-col gap-2 text-body-sm">
        <Row label="Subtotal" value={formatMoney(invoice.subtotalAmount)} />
        {hasDiscount && <Row label="Discount" value={`−${formatMoney(invoice.discountAmount)}`} />}
        <Row label="Total" value={formatMoney(invoice.totalAmount)} strong />
        <Row label="Paid at delivery" value={formatMoney(invoice.paidAmount)} />
        <Row label="Earlier due" value={formatMoney(invoice.previousDueAmount)} />
        <Row label="New total due" value={formatMoney(invoice.dueAmount)} strong />
      </dl>

      <p className="text-body-sm text-muted">
        Prices include VAT. Please pay within {invoice.paymentTermsDays} days.
      </p>
    </article>
  );
}

type TRowProps = { label: string; value: string; strong?: boolean };

function Row(props: TRowProps) {
  const { label, value, strong = false } = props;

  return (
    <div className="flex justify-between gap-3 border-b border-hairline pb-2">
      <dt className={strong ? "text-title-sm" : "text-muted"}>{label}</dt>
      <dd className={strong ? "text-title-sm tabular-nums" : "tabular-nums"}>{value}</dd>
    </div>
  );
}
