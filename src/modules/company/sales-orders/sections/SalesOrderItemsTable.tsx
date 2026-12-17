import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { getOrderTotal } from "../sales-order-status";
import type { TPickStatus, TSalesOrder } from "../sales-orders.types";

type TSalesOrderItemsTableProps = {
  order: TSalesOrder;
};

const pickLabels: Record<TPickStatus, string> = {
  none: "Not picked",
  waiting: "Waiting",
  next: "Next",
  picked: "Picked",
};

export function SalesOrderItemsTable(props: TSalesOrderItemsTableProps) {
  const { order } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead className="text-right">Qty</TableHead>
          <TableHead>Reserved from</TableHead>
          <TableHead>Pick status</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {order.lines.map((line) => (
          <TableRow key={line.id}>
            <TableCell>
              <div className="flex flex-col">
                <span className="text-title-sm">{line.productName}</span>
                {line.quantity > line.available && order.status === "pending" && (
                  <span className="text-body-sm text-error-strong">
                    Only {formatCount(line.available)} available
                  </span>
                )}
              </div>
            </TableCell>
            <TableCell className="text-right tabular-nums">{formatCount(line.quantity)}</TableCell>
            <TableCell className="text-body-sm">
              {line.reservedFrom || "Not reserved yet"}
            </TableCell>
            <TableCell>
              <Badge variant={line.pickStatus === "picked" ? "neutral" : "outline"}>
                {pickLabels[line.pickStatus]}
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(line.unitPrice)}
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(line.quantity * line.unitPrice)}
            </TableCell>
          </TableRow>
        ))}
        <TableRow className="bg-surface-soft">
          <TableCell className="text-title-sm">Total</TableCell>
          <TableCell />
          <TableCell />
          <TableCell />
          <TableCell />
          <TableCell className="text-right text-title-sm tabular-nums whitespace-nowrap">
            {formatBdt(getOrderTotal(order))}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
