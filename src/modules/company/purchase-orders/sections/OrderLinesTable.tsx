import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { getOrderTotal, getOrderTotals } from "../purchase-order-status";
import type { TPurchaseOrder } from "../purchase-orders.types";

type TOrderLinesTableProps = {
  order: TPurchaseOrder;
};

export function OrderLinesTable(props: TOrderLinesTableProps) {
  const { order } = props;
  const totals = getOrderTotals(order);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead className="text-right">Ordered</TableHead>
          <TableHead className="text-right">Received</TableHead>
          <TableHead className="text-right">Good</TableHead>
          <TableHead className="text-right">Damaged</TableHead>
          <TableHead className="text-right">Unit cost</TableHead>
          <TableHead className="text-right">Line total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {order.lines.map((line) => (
          <TableRow key={line.id}>
            <TableCell>
              <div className="flex flex-col">
                <span className="text-title-sm">{line.productName}</span>
                {line.sku && <span className="text-body-sm text-muted">{line.sku}</span>}
              </div>
            </TableCell>
            <TableCell className="text-right tabular-nums">{formatCount(line.ordered)}</TableCell>
            <TableCell className="text-right tabular-nums">{formatCount(line.received)}</TableCell>
            <TableCell className="text-right tabular-nums">{formatCount(line.good)}</TableCell>
            <TableCell className="text-right tabular-nums">{formatCount(line.damaged)}</TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(line.unitCost)}
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(line.ordered * line.unitCost)}
            </TableCell>
          </TableRow>
        ))}
        <TableRow className="bg-surface-soft">
          <TableCell className="text-title-sm">Total</TableCell>
          <TableCell className="text-right tabular-nums">{formatCount(totals.ordered)}</TableCell>
          <TableCell className="text-right tabular-nums">{formatCount(totals.received)}</TableCell>
          <TableCell className="text-right tabular-nums">{formatCount(totals.good)}</TableCell>
          <TableCell className="text-right tabular-nums">{formatCount(totals.damaged)}</TableCell>
          <TableCell />
          <TableCell className="text-right text-title-sm tabular-nums whitespace-nowrap">
            {formatBdt(getOrderTotal(order))}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
