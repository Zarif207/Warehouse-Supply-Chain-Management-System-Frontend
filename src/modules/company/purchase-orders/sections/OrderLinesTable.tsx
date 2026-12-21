import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { getOrderTotals } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";

type TOrderLinesTableProps = {
  order: TPurchaseOrderDetail;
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
          <TableHead className="text-right">Good</TableHead>
          <TableHead className="text-right">Damaged</TableHead>
          <TableHead className="text-right">Still to come</TableHead>
          <TableHead className="text-right">Unit cost</TableHead>
          <TableHead className="text-right">Line total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {order.items.map((line) => (
          <TableRow key={line.id}>
            <TableCell>
              <div className="flex flex-col">
                <span className="text-title-sm">{line.product.name}</span>
                <span className="text-body-sm text-muted">{line.product.sku}</span>
              </div>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {formatCount(line.quantityOrdered)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {formatCount(line.quantityGood)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {formatCount(line.quantityDamaged)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {formatCount(line.quantityOutstanding)}
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatMoney(line.unitBuyingPrice)}
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatMoney(line.lineTotal)}
            </TableCell>
          </TableRow>
        ))}
        <TableRow className="bg-surface-soft">
          <TableCell className="text-title-sm">Total</TableCell>
          <TableCell className="text-right tabular-nums">{formatCount(totals.ordered)}</TableCell>
          <TableCell className="text-right tabular-nums">{formatCount(totals.good)}</TableCell>
          <TableCell className="text-right tabular-nums">{formatCount(totals.damaged)}</TableCell>
          <TableCell className="text-right tabular-nums">
            {formatCount(totals.outstanding)}
          </TableCell>
          <TableCell />
          <TableCell className="text-right text-title-sm tabular-nums whitespace-nowrap">
            {formatMoney(order.totalAmount)}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
