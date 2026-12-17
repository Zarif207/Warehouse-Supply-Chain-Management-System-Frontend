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
import { formatBdt } from "@/lib/formatNumber";
import {
  getOrderTotal,
  getOrderUnits,
  getSourceLabel,
  salesOrderStatusLabels,
} from "../sales-order-status";
import type { TSalesOrder } from "../sales-orders.types";
import { SalesOrderStatusBadge } from "./SalesOrderStatusBadge";

type TSalesOrdersTableProps = {
  orders: TSalesOrder[];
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
          <TableHead>Due</TableHead>
          <TableHead>Status</TableHead>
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
                aria-label={`${order.number}, ${salesOrderStatusLabels[order.status]}`}
              >
                {order.number}
              </Link>
            </TableCell>
            <TableCell>{order.shopName}</TableCell>
            <TableCell>{order.warehouseName}</TableCell>
            <TableCell className="text-right tabular-nums">{getOrderUnits(order)}</TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(getOrderTotal(order))}
            </TableCell>
            <TableCell className={cn("whitespace-nowrap", order.isOverdue && "text-error-strong")}>
              {order.dueLabel}
            </TableCell>
            <TableCell>
              <SalesOrderStatusBadge status={order.status} />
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
