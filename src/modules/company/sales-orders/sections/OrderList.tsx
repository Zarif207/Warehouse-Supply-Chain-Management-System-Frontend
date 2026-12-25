"use client";

import {
  Banknote,
  Check,
  ListChecks,
  Package,
  Pencil,
  Store,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Avatar } from "@/components/Avatar";
import { Link } from "@/components/navigation/Link";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import {
  orderProgress,
  orderStops,
  orderWhen,
  salesOrderStatusLabels,
  salesOrderTones,
} from "../sales-order-status";
import type { TSalesOrderRow } from "../sales-orders.types";

// One icon for each stop, on the stop the order stands at.
const stopIcons: LucideIcon[] = [Pencil, Check, ListChecks, Package, Truck, Store, Banknote];

// Written out so Tailwind sees each class.
const spans = [
  "",
  "col-span-1",
  "col-span-2",
  "col-span-3",
  "col-span-4",
  "col-span-5",
  "col-span-6",
  "col-span-7",
];

type TOrderListProps = {
  base: string;
  orders: TSalesOrderRow[];
  today: string;
  // The pages, under the rows.
  children: ReactNode;
};

// A table with the seven stops on a wide screen; cards below that.
export function OrderList(props: TOrderListProps) {
  const { base, orders, today, children } = props;

  return (
    <div className="flex flex-col gap-3 xl:gap-0 xl:overflow-hidden xl:rounded-md xl:border xl:border-hairline xl:bg-canvas">
      <div
        aria-hidden="true"
        className="hidden grid-cols-12 items-center gap-3 px-6 py-4 text-caption-sm text-muted xl:grid"
      >
        <span className="col-span-3">Shop</span>
        <span className="col-span-7 grid grid-cols-7 text-center">
          {orderStops.map((stop) => (
            <span key={stop}>{stop}</span>
          ))}
        </span>
        <span className="col-span-2 text-right">Amount</span>
      </div>
      <ul className="grid gap-3 md:grid-cols-2 xl:block">
        {orders.map((order) => (
          <li key={order.id} className="xl:border-t xl:border-hairline-soft">
            <OrderRow base={base} order={order} today={today} />
          </li>
        ))}
      </ul>
      <div className="rounded-md border border-hairline bg-canvas *:border-t-0 xl:rounded-none xl:border-0 xl:*:border-t">
        {children}
      </div>
    </div>
  );
}

function OrderRow(props: { base: string; order: TSalesOrderRow; today: string }) {
  const { base, order, today } = props;
  const progress = orderProgress(order);
  const when = orderWhen(order, today);
  const tone = toneOf(order.shop.name);
  const isWaiting = order.status === "PENDING";
  const amount = formatMoney(order.totalAmount);

  return (
    <Link
      href={`${base}/sales-orders/${order.id}`}
      className={cn(
        "flex h-full flex-col gap-3 rounded-md border border-hairline p-4 transition-colors hover:border-ink",
        "xl:grid xl:grid-cols-12 xl:items-center xl:rounded-none xl:border-0 xl:px-6 xl:py-3 xl:hover:bg-surface-soft",
        isWaiting ? "bg-primary-soft/40" : "bg-canvas",
      )}
    >
      <span className="flex min-w-0 items-center gap-3 xl:col-span-3">
        <Avatar name={order.shop.name} className={cn("size-11", tone.ground, tone.art)} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-title-sm font-semibold">{order.shop.name}</span>
          <span className="block truncate text-body-sm text-muted">
            {[order.soNumber, order.area].filter(Boolean).join(", ")}
          </span>
        </span>
        <span className="text-title-md tabular-nums xl:hidden">{amount}</span>
      </span>

      <span className="hidden xl:col-span-7 xl:block">
        <OrderStops order={order} stop={progress.stop} isEnded={progress.isEnded} />
      </span>

      <span className="flex items-center justify-between gap-3 xl:col-span-2 xl:flex-col xl:items-end xl:gap-0">
        <span className="hidden text-title-sm font-semibold tabular-nums xl:block">{amount}</span>
        <span className="text-body-sm xl:hidden">
          {progress.isEnded ? (
            <StatusPill tone={salesOrderTones[order.status]}>
              {salesOrderStatusLabels[order.status]}
            </StatusPill>
          ) : (
            `Step ${progress.stop + 1} of ${orderStops.length}, ${orderStops[progress.stop]}`
          )}
        </span>
        <span
          className={cn(
            "text-caption-sm",
            when?.isLate ? "font-semibold text-error-strong" : "text-muted",
          )}
        >
          {when?.text}
        </span>
      </span>

      <span className="grid grid-cols-7 gap-1 xl:hidden" aria-hidden="true">
        {orderStops.map((stop, index) => (
          <span
            key={stop}
            className={cn(
              "h-1.5 rounded-full",
              index > progress.stop && "bg-hairline-soft",
              index <= progress.stop && (isWaiting ? "bg-primary" : "bg-ink"),
            )}
          />
        ))}
      </span>
    </Link>
  );
}

// Dots on a line: passed stops are solid, the current one carries its icon.
function OrderStops(props: { order: TSalesOrderRow; stop: number; isEnded: boolean }) {
  const { order, stop, isEnded } = props;
  const Icon = stopIcons[stop];
  const shown = isEnded ? orderStops.slice(0, stop) : orderStops;

  return (
    <span className="grid grid-cols-7 items-center">
      <span className="sr-only">
        {isEnded ? salesOrderStatusLabels[order.status] : orderStops[stop]}
      </span>
      {shown.map((name, index) => (
        <span
          key={name}
          aria-hidden="true"
          className="relative flex h-8 items-center justify-center"
        >
          <ShowIf condition={index > 0}>
            <span
              className={cn(
                "absolute left-0 h-0.5 w-1/2",
                index <= stop ? "bg-ink" : "bg-hairline-soft",
              )}
            />
          </ShowIf>
          <ShowIf condition={index < orderStops.length - 1}>
            <span
              className={cn(
                "absolute right-0 h-0.5 w-1/2",
                index < stop ? "bg-ink" : "bg-hairline-soft",
              )}
            />
          </ShowIf>
          {index === stop ? (
            <span
              className={cn(
                "relative flex size-8 items-center justify-center rounded-full text-canvas",
                order.status === "PENDING" ? "bg-primary" : "bg-ink",
              )}
            >
              <Icon className="size-4" />
            </span>
          ) : (
            <span
              className={cn(
                "relative rounded-full",
                index < stop ? "size-2.5 bg-ink" : "size-2.5 border-2 border-hairline bg-canvas",
              )}
            />
          )}
        </span>
      ))}
      <ShowIf condition={isEnded}>
        <span aria-hidden="true" className={cn("flex h-8 items-center", spans[7 - stop])}>
          <ShowIf condition={stop > 0}>
            <span className="h-0.5 w-6 bg-ink" />
          </ShowIf>
          <StatusPill tone={salesOrderTones[order.status]}>
            {salesOrderStatusLabels[order.status]}
          </StatusPill>
        </span>
      </ShowIf>
    </span>
  );
}
