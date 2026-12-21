"use client";

import { Truck } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { setUrlParam } from "@/lib/urlFilters";
import { getDeliveryTab, type TDispatchTab } from "../dispatch-status";
import { useDeliveries } from "../services/dispatch.service.hooks";
import type { TDelivery } from "../dispatch.types";
import { DeliveryStatusBadge } from "./DeliveryStatusBadge";
import { OutForDeliveryCard } from "./OutForDeliveryCard";
import { PackedCard } from "./PackedCard";

type TDispatchSectionProps = {
  companySlug: string;
  canManage: boolean;
};

const tabs: { value: TDispatchTab; label: string; statuses: string[] }[] = [
  { value: "ready", label: "Packed", statuses: ["ASSIGNED", "FAILED"] },
  { value: "out", label: "Out for delivery", statuses: ["OUT"] },
  { value: "done", label: "Done", statuses: ["DELIVERED", "PARTLY_DELIVERED", "FAILED"] },
];

export function DispatchSection(props: TDispatchSectionProps) {
  const { companySlug, canManage } = props;
  const searchParams = useSearchParams();
  const tab = (tabs.find((entry) => entry.value === searchParams.get("tab"))?.value ??
    "ready") as TDispatchTab;
  const statuses = tabs.find((entry) => entry.value === tab)?.statuses ?? [];
  const deliveriesQuery = useDeliveries(statuses);
  // The "packed" and "done" tabs both read FAILED deliveries; the retry outcome decides the tab.
  const deliveries = (deliveriesQuery.data?.pages.flatMap((page) => page.data) ?? []).filter(
    (item) => getDeliveryTab(item) === tab,
  );
  const total = deliveriesQuery.data?.pages[0]?.meta?.total ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Delivery stage" className="flex flex-wrap gap-2">
        {tabs.map((entry) => (
          <button
            key={entry.value}
            type="button"
            role="tab"
            aria-selected={tab === entry.value}
            onClick={() => setUrlParam("tab", entry.value, "ready")}
            className={cn(
              "rounded-full border px-4 py-2 text-body-sm whitespace-nowrap",
              tab === entry.value
                ? "border-ink bg-ink text-canvas"
                : "border-hairline bg-canvas text-ink hover:border-ink",
            )}
          >
            {entry.label}
          </button>
        ))}
      </div>

      {deliveriesQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
      {deliveriesQuery.isError &&
        (isApiError(deliveriesQuery.error) && deliveriesQuery.error.kind === "forbidden" ? (
          <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
        ) : (
          <ErrorState
            message={deliveriesQuery.error.message}
            onRetry={() => deliveriesQuery.refetch()}
          />
        ))}
      {deliveriesQuery.isSuccess &&
        (deliveries.length === 0 ? (
          <div className="rounded-md border border-hairline bg-canvas">
            <EmptyState
              icon={Truck}
              title="Nothing here right now"
              description="Orders appear here as they move through packing and delivery."
            />
          </div>
        ) : (
          <ul className="grid gap-4 lg:grid-cols-2">
            {deliveries.map((delivery) => (
              <li key={delivery.id}>
                {getDeliveryTab(delivery) === "ready" ? (
                  <PackedCard delivery={delivery} canManage={canManage} />
                ) : delivery.status === "OUT" ? (
                  <OutForDeliveryCard delivery={delivery} canManage={canManage} />
                ) : (
                  <DoneCard delivery={delivery} />
                )}
              </li>
            ))}
          </ul>
        ))}
      {deliveriesQuery.isSuccess && (
        <InfiniteScrollFooter
          shown={deliveries.length}
          total={Math.max(total, deliveries.length)}
          onLoadMore={() => {
            if (deliveriesQuery.hasNextPage && !deliveriesQuery.isFetchingNextPage) {
              void deliveriesQuery.fetchNextPage();
            }
          }}
        />
      )}
    </div>
  );
}

type TDoneCardProps = {
  delivery: TDelivery;
};

function DoneCard(props: TDoneCardProps) {
  const { delivery } = props;

  return (
    <article className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md">{delivery.salesOrder.soNumber}</h2>
        <DeliveryStatusBadge delivery={delivery} />
      </div>
      <p className="text-body-sm text-muted">
        {delivery.shop.name} · {delivery.shop.address}
      </p>
      <p className="text-body-sm">
        {delivery.status === "FAILED" ? "Attempted" : "Delivered"} by{" "}
        {delivery.assignedTo?.name ?? "a manager"}
        {delivery.completedAt && ` · ${formatDate(delivery.completedAt.slice(0, 10))}`}
        {` · ${formatMoney(delivery.totalAmount)}`}
        {delivery.overrideBy && ` · finished by ${delivery.overrideBy.name} without the code`}
      </p>
      {delivery.failureReason && (
        <p className="text-body-sm text-error-strong">Failed: {delivery.failureReason}</p>
      )}
      {delivery.note && <p className="text-body-sm text-muted">{delivery.note}</p>}
    </article>
  );
}
