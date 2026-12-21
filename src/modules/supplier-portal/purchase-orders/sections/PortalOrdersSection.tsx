"use client";

import { SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMoney } from "@/lib/money";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { purchaseOrderStatusLabels } from "@/modules/company/purchase-orders/purchase-order-status";
import { purchaseOrderStatuses } from "@/modules/company/purchase-orders/purchase-orders.types";
import { formatOrderDate, getExpectedDate } from "../../portal-orders";
import { usePortalOrders } from "../../services/portal.service.hooks";
import { PortalStatusBadge } from "./PortalStatusBadge";

// Drafts and orders still waiting for the company's approval are never sent to the supplier.
const supplierStatuses = purchaseOrderStatuses.filter(
  (status) => status !== "DRAFT" && status !== "WAITING_FOR_APPROVAL",
);

export function PortalOrdersSection() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("status");
  const status = supplierStatuses.find((item) => item === requested) ?? "all";
  const ordersQuery = usePortalOrders(status);

  const orders = ordersQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = ordersQuery.data?.pages.at(-1)?.meta?.total ?? orders.length;

  return (
    <div className="flex flex-col gap-4">
      <div className="sm:w-56">
        <Select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setUrlParam("status", event.target.value, "all")}
        >
          <option value="all">All statuses</option>
          {supplierStatuses.map((item) => (
            <option key={item} value={item}>
              {purchaseOrderStatusLabels[item]}
            </option>
          ))}
        </Select>
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {ordersQuery.isPending ? (
          <Skeleton className="h-96 w-full" />
        ) : ordersQuery.isError ? (
          <ErrorState message={ordersQuery.error.message} onRetry={() => ordersQuery.refetch()} />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No orders match your filter"
            description="Try a different status."
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filter
              </Button>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Deliver to</TableHead>
                <TableHead>Expected</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <Link
                      href={`/portal/purchase-orders/${order.id}`}
                      className="text-title-sm hover:underline"
                    >
                      {order.poNumber}
                    </Link>
                  </TableCell>
                  <TableCell>{order.deliverTo.name}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {formatOrderDate(getExpectedDate(order))}
                  </TableCell>
                  <TableCell className="text-right tabular-nums whitespace-nowrap">
                    {formatMoney(order.totalAmount)}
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
          shown={orders.length}
          total={total}
          onLoadMore={() => {
            if (!ordersQuery.isFetchingNextPage) void ordersQuery.fetchNextPage();
          }}
        />
      </div>
    </div>
  );
}
