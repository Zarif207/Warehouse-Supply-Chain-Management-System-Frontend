"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { cn } from "@/lib/cn";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { salesOrderBoardStatuses } from "../sales-order-status";
import {
  demoSalesProducts,
  demoSalesReps,
  demoSalesWarehouses,
  demoShopInfo,
} from "../sales-orders.demo";
import type { TSalesOrder, TSalesOrderFormValues } from "../sales-orders.types";
import { SalesOrderFormDialog } from "./SalesOrderFormDialog";
import { SalesOrdersBoard } from "./SalesOrdersBoard";
import { SalesOrdersTable } from "./SalesOrdersTable";

type TSalesOrdersSectionProps = {
  initialOrders: TSalesOrder[];
  companySlug: string;
};

export function SalesOrdersSection(props: TSalesOrdersSectionProps) {
  const { initialOrders, companySlug } = props;
  const searchParams = useSearchParams();
  const [orders, setOrders] = useState(initialOrders);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const view = searchParams.get("view") === "list" ? "list" : "board";
  const query = searchParams.get("q") ?? "";
  const warehouse = searchParams.get("warehouse") ?? "all";
  const due = searchParams.get("due") ?? "all";
  const rep = searchParams.get("rep") ?? "all";
  const filtered = filterOrders(orders, { query, warehouse, due, rep });
  // The board shows the five working columns; the list also shows finished and stopped orders.
  const visible =
    view === "board"
      ? filtered.filter((order) => salesOrderBoardStatuses.includes(order.status))
      : filtered;
  const { count, showMore } = useVisibleCount(searchParams.toString());
  const overdueCount = orders.filter((order) => order.isOverdue).length;

  const handleCreate = (values: TSalesOrderFormValues) => {
    const number = `SO-${5541 + orders.length - initialOrders.length}`;
    setOrders((current) => [buildPendingOrder(values, number), ...current]);
    toast.success("Order saved as Pending", {
      description: `${number} for ${values.shopName}. Nothing is reserved until it is confirmed.`,
    });
    setIsFormOpen(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search sales orders"
            placeholder="Search by order number or shop"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div role="group" aria-label="View" className="flex rounded-md border border-hairline p-1">
          {viewOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={view === option.value}
              onClick={() => setUrlParam("view", option.value, "board")}
              className={cn(
                "rounded-sm px-4 py-2 text-body-sm",
                view === option.value ? "bg-ink text-canvas" : "text-ink hover:bg-surface-soft",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus aria-hidden="true" />
          New order
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:w-56">
          <Select
            aria-label="Filter by warehouse"
            value={warehouse}
            onChange={(event) => setUrlParam("warehouse", event.target.value, "all")}
          >
            <option value="all">All warehouses</option>
            {demoSalesWarehouses.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
        </div>
        <div className="sm:w-44">
          <Select
            aria-label="Filter by due date"
            value={due}
            onChange={(event) => setUrlParam("due", event.target.value, "all")}
          >
            <option value="all">Any due date</option>
            <option value="today">Due today</option>
            <option value="overdue">Overdue</option>
          </Select>
        </div>
        <div className="sm:w-44">
          <Select
            aria-label="Filter by sales rep"
            value={rep}
            onChange={(event) => setUrlParam("rep", event.target.value, "all")}
          >
            <option value="all">All SRs</option>
            {demoSalesReps.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
            <option value="phone">Phone orders</option>
          </Select>
        </div>
        {overdueCount > 0 && (
          <span className="text-body-sm text-error-strong">{overdueCount} overdue</span>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-md border border-hairline bg-canvas">
          <EmptyState
            icon={SearchX}
            title="No sales orders match your filters"
            description="Try a different search or clear the filters."
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filters
              </Button>
            }
          />
        </div>
      ) : view === "board" ? (
        <SalesOrdersBoard orders={visible} companySlug={companySlug} />
      ) : (
        <div className="rounded-md border border-hairline bg-canvas">
          <SalesOrdersTable orders={visible.slice(0, count)} companySlug={companySlug} />
          <InfiniteScrollFooter
            shown={Math.min(count, visible.length)}
            total={visible.length}
            onLoadMore={showMore}
          />
        </div>
      )}

      <SalesOrderFormDialog
        open={isFormOpen}
        onSave={handleCreate}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
}

type TFilters = { query: string; warehouse: string; due: string; rep: string };

function filterOrders(orders: TSalesOrder[], filters: TFilters) {
  const { query, warehouse, due, rep } = filters;
  const needle = query.trim().toLowerCase();

  return orders.filter((order) => {
    if (warehouse !== "all" && order.warehouseName !== warehouse) return false;
    if (due === "overdue" && !order.isOverdue) return false;
    if (due === "today" && order.dueLabel !== "Today") return false;
    if (rep === "phone" && order.salesRep) return false;
    if (rep !== "all" && rep !== "phone" && order.salesRep !== rep) return false;
    if (!needle) return true;
    return [order.number, order.shopName].some((value) => value.toLowerCase().includes(needle));
  });
}

// A new order is always Pending: the stock is not reserved until a manager confirms it.
function buildPendingOrder(values: TSalesOrderFormValues, number: string): TSalesOrder {
  const shop = demoShopInfo[values.shopName];
  return {
    id: number.toLowerCase(),
    number,
    shopName: values.shopName,
    shopAddress: shop?.address ?? "",
    shopContact: shop?.contact ?? "",
    shopEmail: shop?.email ?? "",
    shopDue: shop?.due ?? 0,
    creditLimit: shop?.creditLimit ?? 0,
    warehouseName: values.warehouseName,
    status: "pending",
    salesRep: "",
    enteredBy: "Demo User",
    confirmedBy: "",
    enteredAt: "Just now",
    dueLabel: "Today",
    isOverdue: false,
    isPaid: false,
    assignedTo: "",
    lines: values.lines.map((item, index) => ({
      id: `l-${index + 1}`,
      productName: item.productName,
      sku: demoSalesProducts.find((product) => product.name === item.productName)?.sku ?? "",
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      available: demoSalesProducts.find((product) => product.name === item.productName)?.stock ?? 0,
      reservedFrom: "",
      pickStatus: "none",
    })),
    activity: [{ id: "a-1", actor: "Demo User", text: "Entered the order", at: "Just now" }],
  };
}

const viewOptions = [
  { value: "board", label: "Board" },
  { value: "list", label: "List" },
];
