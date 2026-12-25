"use client";

import { Check, Package, Pencil, Store, Truck, X, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { PackArt } from "@/components/art/PackArt";
import { Avatar } from "@/components/Avatar";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatDayMonth, formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { compareMoney, formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TSalesOrderDetail } from "../sales-orders.types";
import { Warning } from "./NumberPad";

type TPendingOrderProps = {
  order: TSalesOrderDetail;
  base: string;
  canConfirm: boolean;
  // The signed-in person entered this order.
  isMine: boolean;
  // Absent when this person may not cancel.
  onCancel?: () => void;
};

export function PendingOrder(props: TPendingOrderProps) {
  const { order, base, canConfirm, isMine, onCancel } = props;
  const { shop } = order;
  const confirmHref = `${base}/sales-orders/${order.id}?step=confirm`;
  const contact = shop.contactPerson?.split(" ")[0] ?? shop.name;

  const steps: TStep[] = [
    {
      icon: Pencil,
      title: isMine ? "You entered it" : `${order.enteredBy.name} entered it`,
      detail: formatMoment(order.createdAt),
      state: "done",
    },
    {
      icon: Check,
      title: "A manager confirms",
      detail: `Holds ${formatCount(order.pieces)} pieces`,
      state: "current",
    },
    { icon: Package, title: "Packed", detail: "With the invoice", state: "open" },
    { icon: Truck, title: "On the road", detail: `From ${order.warehouse.name}`, state: "open" },
    {
      icon: Store,
      title: `At ${shop.name}`,
      detail: order.requestedDeliveryDate
        ? `Wanted ${formatDayMonth(order.requestedDeliveryDate)}`
        : "No day asked",
      state: "open",
    },
  ];

  const confirmButton = (
    <Button asChild size="lg" className="w-full md:w-auto">
      <Link href={confirmHref}>
        <Check aria-hidden="true" />
        Check and confirm
      </Link>
    </Button>
  );

  return (
    <>
      <Panel className="flex flex-col items-center gap-8 px-4 py-8 sm:px-8 md:py-12">
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-body-sm text-muted">
            <Link href={`${base}/sales-orders`} className="underline underline-offset-4">
              Sales orders
            </Link>
            <span aria-hidden="true"> / </span>
            {order.soNumber} for {shop.name}
          </p>
          <h1 className="text-display-xl text-balance">Waiting for a manager to say yes</h1>
        </div>
        <Steps steps={steps} />
        <ShowIf condition={canConfirm}>
          <div className="max-md:hidden">{confirmButton}</div>
        </ShowIf>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-3">
        <Panel className="flex flex-col gap-4 p-5">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <PackArt
                kind={packKindOf(item.product.name)}
                className={cn("size-16 shrink-0", toneOf(item.product.name).art)}
              />
              <div className="min-w-0">
                <p className="text-title-md break-words">
                  {formatCount(item.quantityOrdered)} {item.product.name}
                </p>
                <p className="text-body-sm text-muted">
                  {formatMoney(item.unitSellingPrice)} each, {formatCount(item.available)} in stock
                </p>
                <p className="text-title-md tabular-nums">{formatMoney(item.lineTotal)}</p>
              </div>
            </div>
          ))}
          <ShowIf condition={order.items.length > 1 || compareMoney(order.discountAmount, "0") > 0}>
            <p className="flex justify-between border-t border-hairline-soft pt-3 text-title-md">
              <span>
                Total
                {compareMoney(order.discountAmount, "0") > 0
                  ? ` after ${formatMoney(order.discountAmount)} off`
                  : ""}
              </span>
              <span className="tabular-nums">{formatMoney(order.totalAmount)}</span>
            </p>
          </ShowIf>
          {order.items
            .filter((item) => item.quantityShort > 0)
            .map((item) => (
              <Warning key={item.id}>
                Only {formatCount(item.available)} {item.product.name} are free. To send less,
                cancel this order and enter a new one.
              </Warning>
            ))}
        </Panel>

        <Panel className="flex items-center gap-4 p-5">
          <Avatar
            name={shop.name}
            className={cn("size-14", toneOf(shop.name).ground, toneOf(shop.name).art)}
          />
          <div className="min-w-0">
            <p className="text-title-md break-words">
              {shop.contactPerson ?? shop.name}
              {shop.phone ? (
                <>
                  ,{" "}
                  <a href={`tel:${shop.phone}`} className="underline-offset-4 hover:underline">
                    {shop.phone}
                  </a>
                </>
              ) : null}
            </p>
            <p className="text-body-sm text-muted break-words">
              {order.deliveryAddress ?? shop.address ?? shop.area ?? "No address"}
            </p>
          </div>
        </Panel>

        <Panel className="flex flex-col items-start justify-center gap-3 p-5">
          {onCancel ? (
            <>
              <div>
                <p className="text-title-sm font-semibold">Did {contact} change their mind?</p>
                <p className="text-body-sm text-muted">You can cancel until the goods leave.</p>
              </div>
              <BaseButton variant="secondary" size="sm" onClick={onCancel}>
                <X aria-hidden="true" />
                Cancel order
              </BaseButton>
            </>
          ) : (
            <p className="text-body-sm text-muted">
              Only a manager or {order.enteredBy.name} can cancel this order.
            </p>
          )}
          <ShowIf condition={!!order.notes}>
            <p className="text-body-sm break-words">Note: {order.notes}</p>
          </ShowIf>
        </Panel>
      </div>

      <ShowIf condition={canConfirm}>
        <Panel className="sticky bottom-16 z-10 p-3 shadow-float md:hidden">{confirmButton}</Panel>
      </ShowIf>
    </>
  );
}

type TStep = {
  icon: LucideIcon;
  title: string;
  detail: ReactNode;
  state: "done" | "current" | "open";
};

const circles = {
  done: "bg-ink text-canvas",
  current: "bg-primary text-on-primary ring-8 ring-primary-soft",
  open: "border-2 border-hairline bg-canvas text-muted",
};

// Five big steps side by side; under each other on a phone.
function Steps(props: { steps: TStep[] }) {
  const { steps } = props;

  return (
    <ol
      aria-label="Where the order stands"
      className="flex w-full flex-col gap-4 md:flex-row md:items-start md:gap-0"
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          aria-current={step.state === "current" ? "step" : undefined}
          className="relative flex items-center gap-4 md:flex-1 md:flex-col md:gap-4 md:text-center"
        >
          <ShowIf condition={index > 0}>
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-10 -left-1/6 hidden h-0.5 w-1/3 md:block xl:top-12",
                step.state === "open" ? "bg-hairline" : "bg-ink",
              )}
            />
          </ShowIf>
          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-full md:size-20 xl:size-24",
              circles[step.state],
            )}
          >
            <step.icon className="size-5 md:size-8" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span
              className={cn(
                "block text-title-sm font-semibold break-words",
                step.state === "open" && "text-muted",
              )}
            >
              {step.title}
            </span>
            <span className="block text-body-sm text-muted">{step.detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
