"use client";

import { ChevronRight } from "lucide-react";
import { DataTable, CellDetail, type TColumn } from "@/components/data-table/DataTable";
import { ListState } from "@/components/data-table/ListState";
import { Pagination } from "@/components/data-table/Pagination";
import { ListToolbar } from "@/components/data-table/ListToolbar";
import { UnderlineTabs } from "@/components/data-table/UnderlineTabs";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Avatar } from "@/components/Avatar";
import { cn } from "@/lib/cn";
import { toneOf } from "@/lib/packArt";
import type { useListParams } from "@/components/data-table/useListParams";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { StatusPill } from "@/components/status/StatusPill";

import { formatCount } from "@/lib/formatNumber";
import { formatDayMonth } from "@/lib/formatDate";
import { compareMoney, formatMoney } from "@/lib/money";
import { useSupplierChoices } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import {
  formatLate,
  orderDay,
  orderGroups,
  purchaseOrderStatusLabels,
  purchaseOrderTones,
} from "../purchase-order-status";
import {
  purchaseOrderStatuses,
  type TOrderSort,
  type TPurchaseOrderRow,
  type TPurchaseOrderStatus,
} from "../purchase-orders.types";
import { useOrderPage, useOrdersByStatus } from "../services/purchase-orders.service.hooks";

import { OrderDecisionButtons, type TDecisionSelection } from "./OrderDecisionModal";

const PAGE_SIZE = 20;
// A tab of several statuses is put together here, from at most this many of each.
const REACH = 100;

const sortLabels: Record<TOrderSort, string> = {
  newest: "Newest first",
  oldest: "Oldest first",
  largest: "Largest amount",
  wanted: "Wanted soonest",
};

const compare: Record<TOrderSort, (a: TPurchaseOrderRow, b: TPurchaseOrderRow) => number> = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
  largest: (a, b) => compareMoney(b.totalAmount, a.totalAmount),
  wanted: (a, b) =>
    (a.requestedDeliveryDate ?? "9999").localeCompare(b.requestedDeliveryDate ?? "9999"),
};

const tabGroups: { key: string; label: string; statuses: readonly TPurchaseOrderStatus[] }[] = [
  { key: "draft", label: "Drafts", statuses: ["DRAFT"] },
  ...orderGroups,
];

type TOrderListProps = {
  base: string;
  onDecision: (selection: TDecisionSelection) => void;
  list: ReturnType<typeof useListParams<"view" | "tab" | "supplier" | "sort">>;
};

export function OrderList(props: TOrderListProps) {
  const { base, list } = props;
  const group = tabGroups.find((item) => item.key === list.values.tab);
  const sort = (list.values.sort || "newest") as TOrderSort;
  const supplierId = list.values.supplier;
  const filters = { search: list.search, supplierId, sort };
  const reach = group ? Math.min(list.page * PAGE_SIZE, REACH) : PAGE_SIZE;
  const byStatus = useOrdersByStatus({ ...filters, page: 1, limit: reach });
  const everything = useOrderPage({ ...filters, page: list.page, limit: PAGE_SIZE }, !group);
  const suppliers = useSupplierChoices();

  const countOf = (statuses: readonly TPurchaseOrderStatus[]) =>
    statuses.reduce((sum, status) => sum + byStatus[status].total, 0);
  const isCounted = purchaseOrderStatuses.every((status) => !byStatus[status].query.isPending);
  const parts = group?.statuses.map((status) => byStatus[status]) ?? [];
  const found = group ? countOf(group.statuses) : (everything.data?.meta?.total ?? 0);
  const total = group ? Math.min(found, REACH) : found;
  const rows = group
    ? parts
        .flatMap((part) => part.rows)
        .sort(compare[sort])
        .slice((list.page - 1) * PAGE_SIZE, list.page * PAGE_SIZE)
    : (everything.data?.data ?? []);
  const query = group
    ? {
        isPending: parts.some((part) => part.query.isPending),
        error: parts.find((part) => part.query.error)?.query.error ?? null,
        refetch: () => parts.forEach((part) => part.query.refetch()),
      }
    : everything;

  const tabs = [
    { value: "", label: "All", count: isCounted ? countOf(purchaseOrderStatuses) : undefined },
    ...tabGroups
      .filter(
        (item) => item.key !== "draft" || byStatus.DRAFT.total > 0 || list.values.tab === "draft",
      )
      .map((item) => ({
        value: item.key,
        label: item.label,
        count: isCounted ? countOf(item.statuses) : undefined,
      })),
  ];
  const isFiltered = list.search !== "" || supplierId !== "" || Boolean(group);

  return (
    <Panel className="overflow-hidden border-0 shadow-card md:grid md:grid-cols-5">
      <div className="px-4 md:hidden">
        <UnderlineTabs
          label="Which orders"
          tabs={tabs}
          value={group?.key ?? ""}
          onChange={(value) => list.set("tab", value)}
        />
      </div>
      <aside
        className="hidden flex-col gap-1 border-r border-hairline-soft p-3 md:col-span-1 md:flex"
        aria-label="Which orders"
      >
        {tabs.map((tab) => (
          <BaseButton
            key={tab.value}
            variant="ghost"
            size="sm"
            aria-pressed={(group?.key ?? "") === tab.value}
            onClick={() => list.set("tab", tab.value)}
            className={cn(
              "w-full justify-between rounded-md",
              (group?.key ?? "") === tab.value &&
                "bg-primary-soft text-primary-text hover:bg-primary-soft",
            )}
          >
            {tab.label}
            <span className="text-muted tabular-nums">{tab.count}</span>
          </BaseButton>
        ))}
      </aside>
      <div className="min-w-0 md:col-span-4">
        <ListToolbar
          search={{
            value: list.search,
            onSearch: (value) => list.set("search", value),
            placeholder: "Search order or supplier",
          }}
          filters={[
            {
              key: "supplier",
              label: "Supplier",
              value: supplierId,
              onChange: (value) => list.set("supplier", value),
              options: [
                { value: "", label: "All suppliers" },
                ...(suppliers.data ?? []).map((supplier) => ({
                  value: supplier.id,
                  label: supplier.name,
                })),
              ],
            },
          ]}
          sort={{
            value: sort,
            onChange: (value) => list.set("sort", value === "newest" ? "" : value),
            options: Object.entries(sortLabels).map(([value, label]) => ({ value, label })),
          }}
        />
        <ListState
          query={query}
          rows={rows}
          isFiltered={isFiltered}
          onClearFilters={() => {
            list.clear();
            list.set("view", "list");
          }}
          deniedHref={`${base}/receiving`}
          empty={
            <EmptyState
              art="/website/approvals.svg"
              title="No orders yet"
              description="Order your first goods."
              action={
                <BaseButton asChild>
                  <Link href={`${base}/purchase-orders/new`}>New purchase order</Link>
                </BaseButton>
              }
            />
          }
        >
          <DataTable
            caption="Purchase orders"
            rows={rows}
            columns={[
              ...columns,
              {
                key: "decision",
                header: "",
                cell: (order) => (
                  <OrderDecisionButtons order={order} onDecision={props.onDecision} />
                ),
              },
            ]}
            rowClassName={(order) =>
              order.status === "WAITING_FOR_APPROVAL" ? "bg-primary-soft" : undefined
            }
            getKey={(order) => order.id}
            rowHref={(order) => `${base}/purchase-orders/${order.id}`}
          />
          <Pagination page={list.page} limit={PAGE_SIZE} total={total} onChange={list.setPage} />
          {found > total ? (
            <p className="px-4 pb-4 text-body-sm text-muted sm:px-6">
              The {REACH} newest are shown here. Search to find an older order.
            </p>
          ) : null}
        </ListState>
      </div>
    </Panel>
  );
}

const columns: TColumn<TPurchaseOrderRow>[] = [
  { key: "order", header: "Order", phone: "title", cell: (order) => order.poNumber },
  {
    key: "supplier",
    header: "Supplier",
    cell: (order) => {
      const tone = toneOf(order.supplier.name);
      return (
        <span className="flex items-center gap-2">
          <Avatar name={order.supplier.name} className={cn("size-8", tone.ground, tone.art)} />
          {order.supplier.name}
        </span>
      );
    },
  },
  {
    key: "goods",
    header: "Goods",
    cell: (order) => (
      <span className="text-muted">
        {order.lineCount} {order.lineCount === 1 ? "product" : "products"}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    phone: "status",
    cell: (order) => (
      <StatusPill tone={purchaseOrderTones[order.status]}>
        {purchaseOrderStatusLabels[order.status]}
      </StatusPill>
    ),
  },
  {
    key: "arrives",
    header: "Arrives",
    cell: (order) => (
      <>
        {order.promisedDeliveryDate ? (
          formatDayMonth(order.promisedDeliveryDate)
        ) : (
          <span className="text-muted">No date yet</span>
        )}
        {orderDay(order)?.isLate ? (
          <CellDetail tone="problem">{formatLate(order.lateDays)}</CellDetail>
        ) : null}
      </>
    ),
  },
  {
    key: "pieces",
    header: "Pieces",
    align: "right",
    cell: (order) => formatCount(order.piecesOrdered),
  },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    phone: "amount",
    cell: (order) => <span className="font-semibold">{formatMoney(order.totalAmount)}</span>,
  },
  {
    key: "open",
    header: "",
    phone: "hidden",
    className: "w-12",
    cell: () => <ChevronRight className="size-4 text-muted" aria-hidden="true" />,
  },
];
