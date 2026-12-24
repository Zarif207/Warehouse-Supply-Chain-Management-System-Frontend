import { Link } from "@/components/navigation/Link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMoney } from "@/lib/money";
import {
  getDebitTotal,
  getGoodValue,
  getPaidTotal,
} from "@/modules/company/suppliers/supplier-balance";
import type { TSupplierPayables } from "@/modules/company/suppliers/suppliers.types";
import { formatOrderDate } from "../../portal-orders";

type TPortalPaymentsSectionProps = {
  payables: TSupplierPayables;
  companyName: string;
};

export function PortalPaymentsSection(props: TPortalPaymentsSectionProps) {
  const { payables, companyName } = props;

  return (
    <section className="flex flex-col gap-4" aria-labelledby="pay-heading">
      <h2 id="pay-heading" className="text-title-md">
        {companyName}
      </h2>
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Figure label="Good pieces × price" value={formatMoney(getGoodValue(payables))} />
        <Figure label="Debit notes" value={`−${formatMoney(getDebitTotal(payables))}`} />
        <Figure label="Paid" value={`−${formatMoney(getPaidTotal(payables))}`} />
        <Figure
          label="Due to you"
          value={formatMoney(payables.due)}
          isProblem={Number(payables.due) > 0}
        />
      </dl>

      <div className="rounded-md border border-hairline bg-canvas">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Receipt</TableHead>
              <TableHead>Order</TableHead>
              <TableHead>Received</TableHead>
              <TableHead className="text-right">Value of good pieces</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payables.receipts.map((receipt) => (
              <TableRow key={receipt.id}>
                <TableCell>{receipt.grnNumber}</TableCell>
                <TableCell>
                  <Link
                    href={`/portal/purchase-orders/${receipt.purchaseOrder.id}`}
                    className="hover:underline"
                  >
                    {receipt.purchaseOrder.poNumber}
                  </Link>
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {formatOrderDate(receipt.receivedAt)}
                </TableCell>
                <TableCell className="text-right tabular-nums whitespace-nowrap">
                  {formatMoney(receipt.goodValue)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {payables.debitNotes.map((note) => (
        <p
          key={note.id}
          className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm"
        >
          <strong>{note.dnNumber}</strong> · Debit note · {note.reason}
          {note.product ? ` · ${note.quantity} × ${note.product.name}` : ""} ·{" "}
          {formatMoney(note.amount)}
        </p>
      ))}
      <p className="text-body-sm text-muted">
        Payments to you are made outside StockFlow. Each company records what it paid.
      </p>
    </section>
  );
}

type TFigureProps = { label: string; value: string; isProblem?: boolean };

function Figure(props: TFigureProps) {
  const { label, value, isProblem = false } = props;

  return (
    <div className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-6">
      <dt className="text-caption text-muted">{label}</dt>
      <dd className={isProblem ? "text-display-md text-error-strong" : "text-display-md"}>
        {value}
      </dd>
    </div>
  );
}
