"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { cn } from "@/lib/cn";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { purchaseOrderStatusLabels, purchaseOrderStatusOrder } from "../purchase-order-status";
import type {
  TPurchaseOrder,
  TPurchaseOrderFormValues,
  TPurchaseOrderStatus,
} from "../purchase-orders.types";
import { PurchaseOrderFormDialog } from "./PurchaseOrderFormDialog";
import { PurchaseOrdersTable } from "./PurchaseOrdersTable";

type TPurchaseOrdersSectionProps = {
  initialOrders: TPurchaseOrder[];
  companySlug: string;
};

export function PurchaseOrdersSection(props: TPurchaseOrdersSectionProps) {
  const { initialOrders, companySlug } = props;
  const searchParams = useSearchParams();
  const [orders, setOrders] = useState(initialOrders);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const query = searchParams.get("q") ?? "";
  const status = searchParams.get("status") ?? "all";
  const visible = filterOrders(orders, query, status);
  const { count, showMore } = useVisibleCount(searchParams.toString());
  const tabs = buildTabs(orders);

  const handleCreate = (values: TPurchaseOrderFormValues) => {
    const number = `PO-${1046 + orders.length - initialOrders.length}`;
    const created = buildDraft(values, number);
    setOrders((current) => [created, ...current]);
    toast.success("Draft saved", { description: `${number} for ${values.supplierName}` });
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
            aria-label="Search purchase orders"
            placeholder="Search by PO number, supplier or warehouse"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus aria-hidden="true" />
          New purchase order
        </Button>
      </div>

      <div role="tablist" aria-label="Status" className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={status === tab.value}
            onClick={() => setUrlParam("status", tab.value, "all")}
            className={cn(
              "rounded-full border px-4 py-2 text-body-sm whitespace-nowrap",
              status === tab.value
                ? "border-ink bg-ink text-canvas"
                : "border-hairline bg-canvas text-ink hover:border-ink",
            )}
          >
            {tab.label} · {tab.count}
          </button>
        ))}
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No purchase orders match your filters"
            description="Try a different search or clear the filters."
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <PurchaseOrdersTable orders={visible.slice(0, count)} companySlug={companySlug} />
        )}
        <InfiniteScrollFooter
          shown={Math.min(count, visible.length)}
          total={visible.length}
          onLoadMore={showMore}
        />
      </div>

      <PurchaseOrderFormDialog
        open={isFormOpen}
        onSave={handleCreate}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
}

function buildTabs(orders: TPurchaseOrder[]) {
  const counts = new Map<TPurchaseOrderStatus, number>();
  for (const order of orders) counts.set(order.status, (counts.get(order.status) ?? 0) + 1);

  const statusTabs = purchaseOrderStatusOrder
    .filter((value) => counts.has(value))
    .map((value) => ({
      value: value as string,
      label: purchaseOrderStatusLabels[value],
      count: counts.get(value) ?? 0,
    }));

  return [{ value: "all", label: "All", count: orders.length }, ...statusTabs];
}

function filterOrders(orders: TPurchaseOrder[], query: string, status: string) {
  const needle = query.trim().toLowerCase();

  return orders.filter((order) => {
    if (status !== "all" && order.status !== status) return false;
    if (!needle) return true;
    return [order.number, order.supplierName, order.warehouseName].some((value) =>
      value.toLowerCase().includes(needle),
    );
  });
}

// A new order always starts as a draft; sending it for approval happens on the details page.
function buildDraft(values: TPurchaseOrderFormValues, number: string): TPurchaseOrder {
  return {
    id: number.toLowerCase(),
    number,
    supplierName: values.supplierName,
    supplierEmail: "",
    supplierPhone: "",
    warehouseName: values.warehouseName,
    status: "draft",
    createdBy: "Demo User",
    createdOn: values.expectedOn,
    expectedOn: values.expectedOn,
    lateDays: 0,
    approvedBy: "",
    paid: 0,
    lines: values.lines.map((item, index) => ({
      id: `l-${index + 1}`,
      productName: item.productName,
      sku: "",
      ordered: item.ordered,
      received: 0,
      good: 0,
      damaged: 0,
      unitCost: item.unitCost,
    })),
    deliveries: [],
    activity: [{ id: "a-1", actor: "Demo User", text: "Created the draft", at: "Just now" }],
  };
}
