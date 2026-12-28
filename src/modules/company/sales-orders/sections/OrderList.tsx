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
import { ShopArt } from "@/components/art/ShopArt";
import { formatCount } from "@/lib/formatNumber";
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
    <div className="flex flex-col gap-3">
      <ul className="grid gap-3 px-4 pb-4 md:grid-cols-2 xl:grid-cols-3">
        {orders.map((order) => (
          <li key={order.id}>
            <OrderRow base={base} order={order} today={today} />
          </li>
        ))}
      </ul>
      <div className="border-t border-hairline-soft">{children}</div>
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
        "flex h-full min-h-52 flex-col justify-between gap-4 rounded-md p-4 shadow-card hover:bg-surface-soft",
        isWaiting ? "bg-primary-soft" : "bg-canvas",
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        <ShopArt
          awning={tone.art}
          goods={order.products?.map((product) => ({ name: product.name, category: null }))}
          className="w-24 sm:w-28"
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-title-sm font-semibold">{order.shop.name}</h2>
          <p className="text-caption-sm text-muted">
            {[order.soNumber, order.area].filter(Boolean).join(", ")}
          </p>
          <p className="mt-2 text-title-md font-semibold">{amount}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 text-caption-sm">
        <span className="text-muted">{formatCount(order.pieces)} pieces</span>
        {when?.text === "Paid" || when?.text === "To pay" ? (
          <StatusPill tone={when.text === "Paid" ? "done" : "waiting"}>{when.text}</StatusPill>
        ) : (
          <span
            className={cn(
              when?.isLate ? "font-semibold text-error-strong" : "text-muted",
              isWaiting && when?.text === "Today" && "font-semibold text-warning",
            )}
          >
            {when?.text === "Today" ? "Wanted today" : when?.text}
          </span>
        )}
      </div>
      <div>
        <OrderStops order={order} stop={progress.stop} isEnded={progress.isEnded} />
        <div className="flex justify-between text-caption-sm">
          <span className="font-semibold">
            {progress.isEnded ? salesOrderStatusLabels[order.status] : orderStops[progress.stop]}
          </span>
          <span className="text-muted">
            Step {progress.stop + 1} of {orderStops.length}
          </span>
        </div>
      </div>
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
                index <= stop ? "bg-primary/50" : "bg-hairline-soft",
              )}
            />
          </ShowIf>
          <ShowIf condition={index < orderStops.length - 1}>
            <span
              className={cn(
                "absolute right-0 h-0.5 w-1/2",
                index < stop ? "bg-primary/50" : "bg-hairline-soft",
              )}
            />
          </ShowIf>
          {index === stop ? (
            <span
              className={cn(
                "relative flex size-8 items-center justify-center rounded-full text-canvas",
                order.status === "PENDING" ? "bg-primary" : "bg-primary/70",
              )}
            >
              <Icon className="size-4" />
            </span>
          ) : (
            <span
              className={cn(
                "relative rounded-full",
                index < stop ? "size-2.5 bg-primary/50" : "size-2.5 bg-hairline",
              )}
            />
          )}
        </span>
      ))}
      <ShowIf condition={isEnded}>
        <span aria-hidden="true" className={cn("flex h-8 items-center", spans[7 - stop])}>
          <ShowIf condition={stop > 0}>
            <span className="h-0.5 w-6 bg-primary/50" />
          </ShowIf>
          <StatusPill tone={salesOrderTones[order.status]}>
            {salesOrderStatusLabels[order.status]}
          </StatusPill>
        </span>
      </ShowIf>
    </span>
  );
}
