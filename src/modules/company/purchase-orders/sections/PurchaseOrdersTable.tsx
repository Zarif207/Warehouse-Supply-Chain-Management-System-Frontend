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
import { formatMoney } from "@/lib/money";
import { formatLate, formatOrderDate, purchaseOrderStatusLabels } from "../purchase-order-status";
import type { TPurchaseOrderRow } from "../purchase-orders.types";
import { PurchaseOrderStatusBadge } from "./PurchaseOrderStatusBadge";

type TPurchaseOrdersTableProps = {
  orders: TPurchaseOrderRow[];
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
          <TableHead>Delivery date</TableHead>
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
                aria-label={`${order.poNumber}, ${purchaseOrderStatusLabels[order.status]}`}
              >
                {order.poNumber}
              </Link>
            </TableCell>
            <TableCell>{order.supplier.name}</TableCell>
            <TableCell>{order.warehouse.name}</TableCell>
            <TableCell className="text-right tabular-nums">{order.lineCount}</TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatMoney(order.totalAmount)}
            </TableCell>
            <TableCell className="whitespace-nowrap">
              <DeliveryDate order={order} />
              {order.lateDays > 0 && (
                <Badge variant="error" className="ml-2">
                  {formatLate(order.lateDays)}
                </Badge>
              )}
            </TableCell>
            <TableCell>
              <PurchaseOrderStatusBadge status={order.status} />
            </TableCell>
            <TableCell>{order.createdBy?.name ?? "System"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

// F7: show the supplier's promised date once there is one; before that, the date we asked for.
function DeliveryDate(props: { order: TPurchaseOrderRow }) {
  const { order } = props;
  if (order.promisedDeliveryDate) {
    return <span>Promised {formatOrderDate(order.promisedDeliveryDate)}</span>;
  }
  if (order.requestedDeliveryDate) {
    return <span>Requested {formatOrderDate(order.requestedDeliveryDate)}</span>;
  }
  return <span>—</span>;
}
