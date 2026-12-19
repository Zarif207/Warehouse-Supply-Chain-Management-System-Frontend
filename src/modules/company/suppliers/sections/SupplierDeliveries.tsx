import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/formatDate";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import type { TSupplierDebitNote, TSupplierDelivery } from "../suppliers.types";

type TSupplierDeliveriesProps = {
  deliveries: TSupplierDelivery[];
  debitNotes: TSupplierDebitNote[];
};

export function SupplierDeliveries(props: TSupplierDeliveriesProps) {
  const { deliveries, debitNotes } = props;

  return (
    <section className="flex flex-col gap-3" aria-labelledby="deliveries-heading">
      <h2 id="deliveries-heading" className="text-title-md">
        Deliveries
      </h2>
      <div className="rounded-md border border-hairline bg-canvas">
        {deliveries.length === 0 ? (
          <p className="p-6 text-body-sm text-muted">Nothing has been received yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Delivery</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Good</TableHead>
                <TableHead className="text-right">Damaged</TableHead>
                <TableHead className="text-right">Missing</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveries.map((delivery) => (
                <TableRow key={delivery.id}>
                  <TableCell>{delivery.receiptNumber}</TableCell>
                  <TableCell className="whitespace-nowrap">{formatDate(delivery.date)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(delivery.good)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(delivery.damaged)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCount(delivery.missing)}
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
            <strong>{note.number}</strong> · Debit note · {note.text} · {formatBdt(note.amount)}
          </span>
          <Badge variant={note.seenBySupplier ? "neutral" : "outline"}>
            {note.seenBySupplier ? "Seen by supplier" : "Not seen yet"}
          </Badge>
        </div>
      ))}
    </section>
  );
}
