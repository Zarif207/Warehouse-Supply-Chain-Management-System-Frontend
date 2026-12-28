"use client";

import { Plus } from "lucide-react";
import { FilterChips } from "@/components/data-table/FilterChips";
import { ListState } from "@/components/data-table/ListState";
import { Pagination } from "@/components/data-table/Pagination";
import { SearchField } from "@/components/data-table/SearchField";
import { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Skeleton } from "@/components/ui/skeleton";
import { todayInDhaka } from "@/lib/formatDate";
import { useWarehouseScope } from "@/modules/company/workspace-shell/warehouse-scope";
import { salesOrderStatuses } from "../sales-orders.types";
import { useOrderPage } from "../services/sales-orders.service.hooks";
import { OrderList } from "./OrderList";

const PAGE_SIZE = 20;

// One status each, plus the late ones.
const chips = [
  { value: "", label: "All" },
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "PICKING", label: "Picking" },
  { value: "PACKED", label: "Packed" },
  { value: "OUT_FOR_DELIVERY", label: "On the road" },
  { value: "DELIVERED", label: "Delivered" },
  { value: "overdue", label: "Overdue" },
];

type TOrdersSectionProps = {
  base: string;
  canEnter: boolean;
};

export function OrdersSection(props: TOrdersSectionProps) {
  const { base, canEnter } = props;
  const { warehouseId } = useWarehouseScope();
  const list = useListParams(["show"]);
  const { show } = list.values;
  const query = useOrderPage({
    search: list.search,
    warehouseId,
    status: salesOrderStatuses.find((status) => status === show),
    overdue: show === "overdue",
    page: list.page,
    limit: PAGE_SIZE,
  });
  const orders = query.data?.data ?? [];

  return (
    <Panel className="overflow-hidden">
      <div className="flex flex-col gap-3 px-4 py-4 sm:px-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0">
          <FilterChips
            chips={chips}
            value={show}
            onChange={(value) => list.set("show", value)}
            label="Show orders"
          />
        </div>
        <SearchField
          value={list.search}
          onSearch={(value) => list.set("search", value)}
          placeholder="Order number or shop"
          className="xl:w-72 xl:shrink-0"
        />
      </div>

      <ListState
        query={query}
        rows={orders}
        isFiltered={list.isFiltered}
        onClearFilters={list.clear}
        deniedHref={`${base}/dashboard`}
        skeleton={<OrdersSkeleton />}
        empty={
          <EmptyState
            art="/website/approvals.svg"
            title="No orders yet"
            description="Visit a shop and take the first one."
            action={
              canEnter ? (
                <BaseButton asChild>
                  <Link href={`${base}/sales-orders/new`}>
                    <Plus aria-hidden="true" />
                    New order
                  </Link>
                </BaseButton>
              ) : undefined
            }
          />
        }
      >
        <OrderList base={base} orders={orders} today={todayInDhaka()}>
          <Pagination
            page={list.page}
            limit={PAGE_SIZE}
            total={query.data?.meta?.total ?? orders.length}
            onChange={list.setPage}
          />
        </OrderList>
      </ListState>
    </Panel>
  );
}

function OrdersSkeleton() {
  return (
    <div
      className="grid gap-3 p-4 md:grid-cols-2 xl:grid-cols-3"
      aria-busy="true"
      aria-label="Loading orders"
    >
      {Array.from({ length: 10 }, (_, index) => (
        <Skeleton key={index} className="h-52 w-full" />
      ))}
    </div>
  );
}
