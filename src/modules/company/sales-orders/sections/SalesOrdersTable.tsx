import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { getPaymentLabel, getSourceLabel, salesOrderStatusLabels } from "../sales-order-status";
import type { TSalesOrderRow } from "../sales-orders.types";
import { SalesOrderStatusBadge } from "./SalesOrderStatusBadge";

type TSalesOrdersTableProps = {
  orders: TSalesOrderRow[];
  companySlug: string;
};

export function SalesOrdersTable(props: TSalesOrdersTableProps) {
  const { orders, companySlug } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order</TableHead>
          <TableHead>Shop</TableHead>
          <TableHead>Ships from</TableHead>
          <TableHead className="text-right">Units</TableHead>
          <TableHead className="text-right">Total</TableHead>
          <TableHead>Delivery date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Payment</TableHead>
          <TableHead>Entered by</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell>
              <Link
                href={`/workspace/${companySlug}/sales-orders/${order.id}`}
                className="text-title-sm underline-offset-4 hover:underline"
                aria-label={`${order.soNumber}, ${salesOrderStatusLabels[order.status]}`}
              >
                {order.soNumber}
              </Link>
            </TableCell>
            <TableCell>{order.shop.name}</TableCell>
            <TableCell>{order.warehouse.name}</TableCell>
            <TableCell className="text-right tabular-nums">{order.pieces}</TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatMoney(order.totalAmount)}
            </TableCell>
            <TableCell className={cn("whitespace-nowrap", order.isOverdue && "text-error-strong")}>
              {order.requestedDeliveryDate ? formatDate(order.requestedDeliveryDate) : "—"}
            </TableCell>
            <TableCell>
              <SalesOrderStatusBadge status={order.status} />
            </TableCell>
            <TableCell className={cn(order.isOverdue && "text-error-strong")}>
              {getPaymentLabel(order)}
            </TableCell>
            <TableCell>
              <Badge variant="neutral">{getSourceLabel(order)}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
