import { Truck } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { SearchField } from "@/components/data-table/SearchField";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { toneOf } from "@/lib/packArt";
import { getArrivalDay, getArrivalPieces } from "../receiving-calc";
import type { TArrival } from "../receiving.types";

type TArrivalListProps = {
  arrivals: TArrival[];
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
  search: string;
  onSearch: (value: string) => void;
  // The row that is open beside the list on a wide screen.
  shownId: string;
  onSelect: (orderId: string) => void;
  today: string;
  homeHref: string;
  className?: string;
};

export function ArrivalList(props: TArrivalListProps) {
  const { arrivals, isLoading, error, onRetry, search, onSearch } = props;
  const { shownId, onSelect, today, homeHref, className } = props;

  return (
    <Panel className={cn("flex h-fit flex-col overflow-hidden", className)}>
      <div className="flex flex-col gap-4 border-b border-hairline-soft px-4 py-5 sm:px-6">
        <h1 className="text-display-lg">Arrivals</h1>
        <SearchField value={search} onSearch={onSearch} placeholder="Supplier or order number" />
      </div>
      {error ? (
        isApiError(error) && error.kind === "forbidden" ? (
          <AccessDenied backHref={homeHref} />
        ) : (
          <ErrorState error={error} onRetry={onRetry} />
        )
      ) : (
        <CustomSuspense isLoading={isLoading} fallback={<ArrivalListSkeleton />}>
          <NoResultFoundWrapper
            data={arrivals}
            fallback={
              search ? (
                <EmptyState
                  title="No delivery matches"
                  description="Try another supplier name or order number."
                  action={
                    <BaseButton variant="secondary" onClick={() => onSearch("")}>
                      Clear search
                    </BaseButton>
                  }
                />
              ) : (
                <EmptyState
                  icon={Truck}
                  title="No trucks expected."
                  description="An order shows here when the supplier has accepted it."
                />
              )
            }
          >
            <ul>
              {arrivals.map((arrival) => {
                const day = getArrivalDay(arrival, today);
                const tone = toneOf(arrival.supplier.name);
                const isShown = arrival.purchaseOrder.id === shownId;
                return (
                  <li key={arrival.purchaseOrder.id}>
                    <button
                      type="button"
                      aria-current={isShown || undefined}
                      onClick={() => onSelect(arrival.purchaseOrder.id)}
                      className={cn(
                        "flex w-full cursor-pointer items-center gap-3 border-b border-l-4 border-hairline-soft border-l-transparent px-4 py-4 text-left hover:bg-surface-soft sm:px-5",
                        isShown && "lg:border-l-primary lg:bg-primary-soft",
                      )}
                    >
                      <Avatar
                        name={arrival.supplier.name}
                        className={cn("size-12", tone.ground, tone.art)}
                      />
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-title-sm">{arrival.supplier.name}</span>
                        <span className="text-body-sm text-muted">
                          {arrival.purchaseOrder.poNumber}, {formatCount(getArrivalPieces(arrival))}{" "}
                          pieces
                        </span>
                      </span>
                      {day ? <StatusPill tone={day.tone}>{day.label}</StatusPill> : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </Panel>
  );
}

export function ArrivalListSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-4" aria-busy="true">
      {[0, 1, 2, 3].map((row) => (
        <Skeleton key={row} className="h-16 w-full" />
      ))}
    </div>
  );
}
