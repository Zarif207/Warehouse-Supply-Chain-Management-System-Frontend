import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type { TSupplierDebitNote, TSupplierReceipt } from "../suppliers.types";

type TSupplierDeliveriesProps = {
  receipts: TSupplierReceipt[];
  debitNotes: TSupplierDebitNote[];
};

export function SupplierDeliveries(props: TSupplierDeliveriesProps) {
  const { receipts, debitNotes } = props;

  return (
    <section className="flex flex-col gap-3" aria-labelledby="deliveries-heading">
      <h2 id="deliveries-heading" className="text-title-md">
        Deliveries
      </h2>
      <div className="rounded-md border border-hairline bg-canvas">
        {receipts.length === 0 ? (
          <p className="p-6 text-body-sm text-muted">Nothing has been received yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Delivery</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Good pieces value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {receipts.map((receipt) => (
                <TableRow key={receipt.id}>
                  <TableCell>{receipt.grnNumber}</TableCell>
                  <TableCell>{receipt.purchaseOrder.poNumber}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {formatDate(receipt.receivedAt.slice(0, 10))}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatMoney(receipt.goodValue)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
      {debitNotes.map((note) => (
        <div
          key={note.id}
          className="flex flex-col gap-2 rounded-md border border-hairline bg-surface-soft p-4 text-body-sm sm:flex-row sm:items-center sm:justify-between"
        >
          <span>
            <strong>{note.dnNumber}</strong> · Debit note · {note.reason} ·{" "}
            {formatMoney(note.amount)}
          </span>
          <Badge variant={note.seenBySupplierAt ? "neutral" : "outline"}>
            {note.seenBySupplierAt ? "Seen by supplier" : "Not seen yet"}
          </Badge>
        </div>
      ))}
    </section>
  );
}
