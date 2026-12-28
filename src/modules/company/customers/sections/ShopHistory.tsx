"use client";

import {
  Banknote,
  Clock,
  History,
  Plus,
  Truck,
  Undo2,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";
import type { TShop } from "../customers.types";
import type { useShopLedger } from "../services/customers.service.hooks";
import { addedEvent, dayLabel, shopEvents, type TShopEvent } from "../shop-history";

type TShopHistoryProps = {
  shop: TShop;
  ledger: ReturnType<typeof useShopLedger>;
  base: string;
  canOrder: boolean;
  className?: string;
};

// What happened with this shop (9.3). It can fail while the shop itself is still shown.
export function ShopHistory(props: TShopHistoryProps) {
  const { shop, ledger, base, canOrder, className } = props;
  const events = ledger.data
    ? shopEvents(ledger.data).filter((event) => event.kind !== "open" && event.kind !== "late")
    : [];
  const added = addedEvent(shop);

  return (
    <Panel className={cn("flex flex-col gap-4 p-5 sm:p-6", className)}>
      <h2 className="text-title-md font-semibold">Money and goods</h2>
      {ledger.error ? (
        isApiError(ledger.error) && ledger.error.kind === "forbidden" ? (
          <AccessDenied backHref={`${base}/customers`} backLabel="All shops" />
        ) : (
          <ErrorState error={ledger.error} onRetry={() => ledger.refetch()} />
        )
      ) : (
        <CustomSuspense isLoading={ledger.isPending} fallback={<HistorySkeleton />}>
          <NoResultFoundWrapper
            data={events}
            fallback={
              <>
                <div className="flex flex-col items-start gap-3 rounded-sm bg-surface-soft p-4">
                  <p className="text-body-md">Nothing delivered or paid yet.</p>
                  {canOrder ? (
                    <Button asChild variant="secondary" size="sm">
                      <Link href={`${base}/sales-orders/new?customerId=${shop.id}`}>
                        <Plus aria-hidden="true" />
                        New order
                      </Link>
                    </Button>
                  ) : null}
                </div>
                <EventList events={[added]} base={base} />
              </>
            }
          >
            <EventList events={[...events, added]} base={base} />
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </Panel>
  );
}

const looks: Record<TShopEvent["kind"], { icon: LucideIcon; tone: string }> = {
  open: { icon: Clock, tone: "bg-warning-soft text-warning" },
  late: { icon: Clock, tone: "bg-error-soft text-error-strong" },
  payment: { icon: Banknote, tone: "bg-success-soft text-success" },
  "taken-back": { icon: Undo2, tone: "bg-surface-strong text-body" },
  return: { icon: Undo2, tone: "bg-warning-soft text-warning" },
  delivery: { icon: Truck, tone: "bg-info-soft text-info" },
  "old-due": { icon: History, tone: "bg-surface-strong text-body" },
  added: { icon: UserRound, tone: "bg-surface-strong text-body" },
};

function EventList(props: { events: TShopEvent[]; base: string }) {
  const { events, base } = props;

  return (
    <ol aria-label="What happened with this shop" className="flex flex-col">
      {events.map((event) => {
        const { icon: Icon, tone } = looks[event.kind];
        return (
          <li key={event.id} className="group flex gap-4">
            <span className="flex flex-col items-center">
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full",
                  tone,
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="w-0.5 flex-1 bg-hairline-soft group-last:hidden" />
            </span>
            <span className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-4 pt-1 pb-6 group-last:pb-0">
              <span className="flex min-w-0 flex-col">
                <span className={cn("font-semibold", event.kind === "late" && "text-error-strong")}>
                  {event.title}
                </span>
                {event.orderId ? (
                  <Link
                    href={`${base}/sales-orders/${event.orderId}`}
                    className="w-fit text-body-sm text-muted underline-offset-4 hover:underline"
                  >
                    {event.detail}
                  </Link>
                ) : (
                  <span className="text-body-sm text-muted">{event.detail}</span>
                )}
              </span>
              <span className="ml-auto flex shrink-0 flex-col items-end tabular-nums">
                {event.amount === undefined ? null : (
                  <span className="font-semibold">{formatMoney(event.amount)}</span>
                )}
                {event.day ? (
                  <span className="text-body-sm text-muted">{dayLabel(event.day)}</span>
                ) : null}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function HistorySkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading what happened">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="flex gap-4">
          <Skeleton className="size-11 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2 pt-1">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  );
}
