import { Badge } from "@/components/ui/badge";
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
import type { TSalesOrderDetail } from "../sales-orders.types";

type TSalesOrderItemsTableProps = {
  order: TSalesOrderDetail;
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
          <TableHead>Picked</TableHead>
          <TableHead className="text-right">Price</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {order.items.map((line) => {
          const picked = line.reservations.reduce((sum, item) => sum + item.pickedQuantity, 0);
          return (
            <TableRow key={line.id}>
              <TableCell>
                <div className="flex flex-col">
                  <span className="text-title-sm">{line.product.name}</span>
                  {line.quantityShort > 0 && order.status === "PENDING" && (
                    <span className="text-body-sm text-error-strong">
                      Only {formatCount(line.available)} available
                    </span>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCount(line.quantityOrdered)}
              </TableCell>
              <TableCell className="text-body-sm">
                {line.reservations.length === 0
                  ? "Not reserved yet"
                  : line.reservations
                      .map(
                        (item) =>
                          `${item.shelf.code}${item.batch ? ` · ${item.batch.batchNumber}` : ""} (${item.quantity})`,
                      )
                      .join(", ")}
              </TableCell>
              <TableCell>
                <Badge variant={picked >= line.quantityOrdered ? "neutral" : "outline"}>
                  {picked >= line.quantityOrdered
                    ? "Picked"
                    : picked > 0
                      ? `${picked} of ${line.quantityOrdered}`
                      : "Not picked"}
                </Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums whitespace-nowrap">
                {formatMoney(line.unitSellingPrice)}
              </TableCell>
              <TableCell className="text-right tabular-nums whitespace-nowrap">
                {formatMoney(line.lineTotal)}
              </TableCell>
            </TableRow>
          );
        })}
        <TableRow className="bg-surface-soft">
          <TableCell className="text-title-sm">Total</TableCell>
          <TableCell />
          <TableCell />
          <TableCell />
          <TableCell />
          <TableCell className="text-right text-title-sm tabular-nums whitespace-nowrap">
            {formatMoney(order.totalAmount)}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
