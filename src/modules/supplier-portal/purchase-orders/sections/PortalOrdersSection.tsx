"use client";

import { SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { formatBdt } from "@/lib/formatNumber";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import {
  formatOrderDate,
  getOrderTotal,
  purchaseOrderStatusLabels,
  purchaseOrderStatusOrder,
} from "@/modules/company/purchase-orders/purchase-order-status";
import type { TPortalOrder } from "../../portal.types";
import { PortalStatusBadge } from "./PortalStatusBadge";

type TPortalOrdersSectionProps = {
  orders: TPortalOrder[];
  companies: string[];
};

export function PortalOrdersSection(props: TPortalOrdersSectionProps) {
  const { orders, companies } = props;
  const searchParams = useSearchParams();
  const company = searchParams.get("company") ?? "all";
  const status = searchParams.get("status") ?? "all";

  const visible = orders.filter(
    (order) =>
      (company === "all" || order.companyName === company) &&
      (status === "all" || order.status === status),
  );
  const { count, showMore } = useVisibleCount(searchParams.toString());
  const presentStatuses = purchaseOrderStatusOrder.filter((item) =>
    orders.some((order) => order.status === item),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="sm:w-56">
          <Select
            aria-label="Filter by company"
            value={company}
            onChange={(event) => setUrlParam("company", event.target.value, "all")}
          >
            <option value="all">All companies</option>
            {companies.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Select>
        </div>
        <div className="sm:w-56">
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => setUrlParam("status", event.target.value, "all")}
          >
            <option value="all">All statuses</option>
            {presentStatuses.map((item) => (
              <option key={item} value={item}>
                {purchaseOrderStatusLabels[item]}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <p className="text-body-sm text-muted" aria-live="polite">
        Showing {visible.length} of {orders.length} orders
      </p>

      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No orders match your filters"
            description="Try a different company or status."
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Expected</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.slice(0, count).map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <Link
                      href={`/portal/purchase-orders/${order.id}`}
                      className="text-title-sm hover:underline"
                    >
                      {order.number}
                    </Link>
                  </TableCell>
                  <TableCell>{order.companyName}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {formatOrderDate(order.expectedOn)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums whitespace-nowrap">
                    {formatBdt(getOrderTotal(order))}
                  </TableCell>
                  <TableCell>
                    <PortalStatusBadge status={order.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        <InfiniteScrollFooter
          shown={Math.min(count, visible.length)}
          total={visible.length}
          onLoadMore={showMore}
        />
      </div>
    </div>
  );
}
