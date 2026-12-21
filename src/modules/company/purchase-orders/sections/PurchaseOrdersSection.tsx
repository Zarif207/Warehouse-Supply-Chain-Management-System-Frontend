"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { purchaseOrderStatusLabels, purchaseOrderTabOrder } from "../purchase-order-status";
import type { TPurchaseOrderFormValues, TReorderSuggestion } from "../purchase-orders.types";
import {
  useCreatePurchaseOrder,
  usePurchaseOrders,
} from "../services/purchase-orders.service.hooks";
import { PurchaseOrderFormDialog, type TPurchaseOrderStart } from "./PurchaseOrderFormDialog";
import { PurchaseOrdersTable } from "./PurchaseOrdersTable";
import { ReorderSuggestions } from "./ReorderSuggestions";

type TPurchaseOrdersSectionProps = {
  companySlug: string;
};

// Tab counts need `GET /purchase-orders/counts`, which the backend has not added yet, so the tabs
// show names only.
const tabs = [
  { value: "all", label: "All" },
  ...purchaseOrderTabOrder.map((value) => ({ value, label: purchaseOrderStatusLabels[value] })),
];

export function PurchaseOrdersSection(props: TPurchaseOrdersSectionProps) {
  const { companySlug } = props;
  const searchParams = useSearchParams();
  const [formStart, setFormStart] = useState<TPurchaseOrderStart | null>(null);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const create = useCreatePurchaseOrder();

  const query = searchParams.get("q") ?? "";
  const status = searchParams.get("status") ?? "all";
  const ordersQuery = usePurchaseOrders({ query: useDeferredValue(query), status });
  const orders = ordersQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = ordersQuery.data?.pages[0]?.meta?.total ?? 0;

  const handleCreate = (values: TPurchaseOrderFormValues) => {
    create.mutate(values, {
      onSuccess: () => {
        toast.success("Draft saved");
        setFormStart(null);
        setServerErrors({});
      },
      onError: (error) => {
        const fields = toFieldErrors(error);
        if (Object.keys(fields).length > 0) setServerErrors(fields);
        else toast.error(error.message);
      },
    });
  };

  const handleDraftFromSuggestion = (suggestion: TReorderSuggestion) =>
    setFormStart({
      supplierId: suggestion.supplier?.id,
      warehouseId: suggestion.warehouse.id,
      productId: suggestion.product.id,
      quantity: suggestion.suggestedQuantity,
    });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Purchase orders"
        description={ordersQuery.isSuccess ? `${total} orders match` : undefined}
      />
      <ReorderSuggestions onDraft={handleDraftFromSuggestion} />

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
          <Button onClick={() => setFormStart({})}>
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
              {tab.label}
            </button>
          ))}
        </div>

        <div className="rounded-md border border-hairline bg-canvas">
          {ordersQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
          {ordersQuery.isError &&
            (isApiError(ordersQuery.error) && ordersQuery.error.kind === "forbidden" ? (
              <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
            ) : (
              <ErrorState
                message={ordersQuery.error.message}
                onRetry={() => ordersQuery.refetch()}
              />
            ))}
          {ordersQuery.isSuccess &&
            (orders.length === 0 ? (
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
              <PurchaseOrdersTable orders={orders} companySlug={companySlug} />
            ))}
          {ordersQuery.isSuccess && (
            <InfiniteScrollFooter
              shown={orders.length}
              total={total}
              onLoadMore={() => {
                if (ordersQuery.hasNextPage && !ordersQuery.isFetchingNextPage) {
                  void ordersQuery.fetchNextPage();
                }
              }}
            />
          )}
        </div>
      </div>

      <PurchaseOrderFormDialog
        open={formStart !== null}
        start={formStart ?? {}}
        saving={create.isPending}
        serverErrors={serverErrors}
        onSave={handleCreate}
        onClose={() => {
          setFormStart(null);
          setServerErrors({});
        }}
      />
    </div>
  );
}
