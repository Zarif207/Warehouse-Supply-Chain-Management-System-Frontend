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
import { formatBdt } from "@/lib/formatNumber";
import {
  formatLate,
  formatOrderDate,
  getOrderTotal,
  purchaseOrderStatusLabels,
} from "../purchase-order-status";
import type { TPurchaseOrder } from "../purchase-orders.types";
import { PurchaseOrderStatusBadge } from "./PurchaseOrderStatusBadge";

type TPurchaseOrdersTableProps = {
  orders: TPurchaseOrder[];
  companySlug: string;
};

export function PurchaseOrdersTable(props: TPurchaseOrdersTableProps) {
  const { orders, companySlug } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>PO</TableHead>
          <TableHead>Supplier</TableHead>
          <TableHead>Deliver to</TableHead>
          <TableHead className="text-right">Lines</TableHead>
          <TableHead className="text-right">Total</TableHead>
          <TableHead>Expected</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created by</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell>
              <Link
                href={`/workspace/${companySlug}/purchase-orders/${order.id}`}
                className="text-title-sm underline-offset-4 hover:underline"
                aria-label={`${order.number}, ${purchaseOrderStatusLabels[order.status]}`}
              >
                {order.number}
              </Link>
            </TableCell>
            <TableCell>{order.supplierName}</TableCell>
            <TableCell>{order.warehouseName}</TableCell>
            <TableCell className="text-right tabular-nums">{order.lines.length}</TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(getOrderTotal(order))}
            </TableCell>
            <TableCell className="whitespace-nowrap">
              {formatOrderDate(order.expectedOn)}
              {order.lateDays > 0 && (
                <Badge variant="error" className="ml-2">
                  {formatLate(order.lateDays)}
                </Badge>
              )}
            </TableCell>
            <TableCell>
              <PurchaseOrderStatusBadge status={order.status} />
            </TableCell>
            <TableCell>{order.createdBy}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
