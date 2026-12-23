import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import {
  getSourceLabel,
  salesOrderBoardStatuses,
  salesOrderStatusLabels,
} from "../sales-order-status";
import type { TSalesOrderRow } from "../sales-orders.types";

type TSalesOrdersBoardProps = {
  orders: TSalesOrderRow[];
  companySlug: string;
};

export function SalesOrdersBoard(props: TSalesOrdersBoardProps) {
  const { orders, companySlug } = props;

  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {salesOrderBoardStatuses.map((status) => {
        const column = orders.filter((order) => order.status === status);
        return (
          <section
            key={status}
            aria-label={salesOrderStatusLabels[status]}
            className="flex min-w-64 flex-1 flex-col gap-3 rounded-md bg-surface-soft p-3"
          >
            <div className="flex items-center justify-between px-1">
              <h2 className="text-title-sm">{salesOrderStatusLabels[status]}</h2>
              <span className="text-body-sm text-muted">{column.length}</span>
            </div>
            {column.length === 0 ? (
              <p className="px-1 py-4 text-body-sm text-muted">No orders here.</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {column.map((order) => (
                  <li key={order.id}>
                    <BoardCard order={order} companySlug={companySlug} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

type TBoardCardProps = {
  order: TSalesOrderRow;
  companySlug: string;
};

function BoardCard(props: TBoardCardProps) {
  const { order, companySlug } = props;

  return (
    <Link
      href={`/workspace/${companySlug}/sales-orders/${order.id}`}
      className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-4 hover:border-ink"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-title-sm">{order.soNumber}</span>
        <span className={cn("text-caption", order.isOverdue ? "text-error-strong" : "text-muted")}>
          {order.isOverdue
            ? "Overdue"
            : order.requestedDeliveryDate
              ? formatDate(order.requestedDeliveryDate)
              : "No date"}
        </span>
      </span>
      <span className="text-body-md">{order.shop.name}</span>
      <span className="text-body-sm text-muted">
        {order.lineCount} {order.lineCount === 1 ? "line" : "lines"} · {order.pieces} pieces
      </span>
      <span className="flex items-center justify-between gap-2">
        {order.creditOverrideReason ? (
          <Badge variant="error">Over credit limit</Badge>
        ) : (
          <Badge variant="neutral">{getSourceLabel(order)}</Badge>
        )}
        <span className="text-title-sm tabular-nums">{formatMoney(order.totalAmount)}</span>
      </span>
    </Link>
  );
}
