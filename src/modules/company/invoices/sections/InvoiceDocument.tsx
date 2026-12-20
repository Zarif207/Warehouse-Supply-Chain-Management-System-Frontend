import { formatBdt } from "@/lib/formatNumber";
import { formatDate } from "@/lib/formatDate";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getNewDue, getSubtotal, getTotal } from "../invoice-totals";
import type { TInvoice, TInvoiceCompany, TInvoiceVersion } from "../invoices.types";

type TInvoiceDocumentProps = {
  invoice: TInvoice;
  version: TInvoiceVersion;
  company: TInvoiceCompany;
};

export function InvoiceDocument(props: TInvoiceDocumentProps) {
  const { invoice, version, company } = props;

  return (
    <article className="flex flex-col gap-6 rounded-md border border-hairline bg-canvas p-6 sm:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div className="flex flex-col text-body-sm">
          <span className="text-title-md">{company.name}</span>
          <span className="text-muted">{company.address}</span>
          <span className="text-muted">{company.contact}</span>
        </div>
        <div className="flex flex-col text-body-sm sm:text-right">
          <span className="text-title-md">INVOICE</span>
          <span>
            {invoice.number} · <strong>{version.label}</strong>
          </span>
          <span className="text-muted">
            Order {invoice.orderNumber} · dated {formatDate(invoice.date)}
          </span>
        </div>
      </header>

      <div className="grid gap-4 text-body-sm sm:grid-cols-2">
        <div className="flex flex-col">
          <span className="text-caption text-muted">Bill to</span>
          <strong>{invoice.shopName}</strong>
          <span className="text-muted">{invoice.shopAddress}</span>
          <span className="text-muted">{invoice.shopContact}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-caption text-muted">Entered by · confirmed by</span>
          <span>
            {invoice.enteredBy} · {invoice.confirmedBy || "Not confirmed"}
          </span>
          {invoice.deliveredBy && (
            <>
              <span className="text-caption text-muted">Delivered by</span>
              <span>{invoice.deliveredBy}</span>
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
          {version.items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex flex-col">
                  <span>{item.productName}</span>
                  {item.note && <span className="text-body-sm text-muted">{item.note}</span>}
                </div>
              </TableCell>
              <TableCell className="text-right tabular-nums">{item.quantity}</TableCell>
              <TableCell className="text-right tabular-nums">{formatBdt(item.unitPrice)}</TableCell>
              <TableCell className="text-right tabular-nums">
                {formatBdt(item.quantity * item.unitPrice)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <dl className="ml-auto flex w-full max-w-sm flex-col gap-2 text-body-sm">
        <Row label="Subtotal" value={formatBdt(getSubtotal(version))} />
        {version.discount > 0 && (
          <Row
            label={`Discount · given by ${version.discountBy}`}
            value={`−${formatBdt(version.discount)}`}
          />
        )}
        <Row label="Total" value={formatBdt(getTotal(version))} strong />
        <Row label="Paid at delivery" value={formatBdt(version.paid)} />
        <Row label="Earlier due" value={formatBdt(version.earlierDue)} />
        <Row label="New total due" value={formatBdt(getNewDue(version))} strong />
      </dl>

      <p className="text-body-sm text-muted">
        Prices include VAT. Please pay within the payment days agreed for your shop.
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
