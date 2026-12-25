"use client";

import { Banknote, Check, Package, ReceiptText, Truck, X } from "lucide-react";
import type { ReactNode } from "react";
import { PackArt } from "@/components/art/PackArt";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatDate, formatMoment } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import { salesOrderStatusLabels, salesOrderTones } from "../sales-order-status";
import type { TSalesOrderDetail } from "../sales-orders.types";
import { DeliveryMap } from "./DeliveryMap";

type TOrderJourneyProps = {
  order: TSalesOrderDetail;
  base: string;
  canRecordPayment: boolean;
  onCancel?: () => void;
};

// A confirmed order and everything after it: the way on the left, the facts on the right.
export function OrderJourney(props: TOrderJourneyProps) {
  const { order, base, canRecordPayment, onCancel } = props;
  const invoice = order.invoices.find((item) => item.isCurrent) ?? order.invoices.at(-1);
  const isDelivered = order.status === "DELIVERED" || order.status === "PARTLY_DELIVERED";
  const paid = order.amountPaid;
  const left = subtractMoney(order.totalAmount, paid);
  const ending = order.statusHistory.findLast((entry) => entry.toStatus === order.status);
  const { mark: Mark, circle } = lookOf(order.status);
  const invoiceHref = invoice ? `${base}/invoices/${invoice.id}` : "";
  // Nothing is owed for goods that have not arrived.
  const canPay = canRecordPayment && isDelivered && !!invoice && compareMoney(left, "0") > 0;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-5">
      <Panel className="flex flex-col gap-5 p-5 sm:p-8 lg:order-2 lg:col-span-2">
        <p className="text-caption-sm text-muted">
          <Link href={`${base}/sales-orders`} className="underline underline-offset-4">
            Sales orders
          </Link>{" "}
          / {order.soNumber}
        </p>
        <div className="flex items-center gap-4">
          <span
            className={cn("flex size-14 shrink-0 items-center justify-center rounded-full", circle)}
          >
            <Mark className="size-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="text-display-sm text-balance break-words">{headlineOf(order)}</h1>
            <p className="text-body-sm text-muted">
              {[
                order.deliveredAt ? formatMoment(order.deliveredAt) : "",
                order.deliveryAddress ?? order.shop.address ?? order.shop.area,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>
        </div>
        <StatusPill tone={salesOrderTones[order.status]}>
          {salesOrderStatusLabels[order.status]}
        </StatusPill>
        <ShowIf condition={order.status === "CANCELLED" && !!ending?.reason}>
          <p className="text-body-sm">
            {ending?.changedBy?.name ?? "Somebody"} cancelled it: {ending?.reason}
          </p>
        </ShowIf>

        <ul className="flex flex-col gap-4 rounded-md bg-surface-soft p-4">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center gap-4">
              <PackArt
                kind={packKindOf(item.product.name)}
                className={cn("size-12 shrink-0", toneOf(item.product.name).art)}
              />
              <div className="min-w-0 flex-1">
                <p className="text-title-sm font-semibold break-words">{item.product.name}</p>
                <p className="text-body-sm text-muted tabular-nums">
                  {formatCount(item.quantityOrdered)} × {formatMoney(item.unitSellingPrice)}
                </p>
              </div>
              <p className="text-title-md tabular-nums">{formatMoney(item.lineTotal)}</p>
            </li>
          ))}
        </ul>

        <dl className="flex flex-col">
          <ShowIf condition={compareMoney(order.discountAmount, "0") > 0}>
            <Fact label="Discount">{formatMoney(order.discountAmount)}</Fact>
          </ShowIf>
          <Fact label="Total">{formatMoney(order.totalAmount)}</Fact>
          <ShowIf condition={compareMoney(paid, "0") > 0}>
            <Fact label="Paid">{formatMoney(paid)}</Fact>
          </ShowIf>
          <ShowIf condition={isDelivered}>
            <Fact label="Still to pay">{formatMoney(left)}</Fact>
          </ShowIf>
          <ShowIf condition={!!order.dueDate && compareMoney(left, "0") > 0}>
            <Fact label="Last day to pay">
              <span className={cn(order.isOverdue && "text-error-strong")}>
                {order.dueDate ? formatDate(order.dueDate) : ""}
              </span>
            </Fact>
          </ShowIf>
          <ShowIf condition={!!invoice}>
            <Fact label="Invoice">
              <Link href={invoiceHref} className="underline underline-offset-4">
                {invoice?.invoiceNumber}
              </Link>
            </Fact>
          </ShowIf>
          <Fact label="From">{order.warehouse.name}</Fact>
          <Fact label="Entered by">{order.enteredBy.name}</Fact>
          <ShowIf condition={!!order.confirmedBy}>
            <Fact label="Confirmed by">{order.confirmedBy?.name}</Fact>
          </ShowIf>
          <ShowIf condition={!!order.creditOverrideReason}>
            <Fact label="Above the credit limit">{order.creditOverrideReason}</Fact>
          </ShowIf>
          <ShowIf condition={!!order.notes}>
            <Fact label="Note">{order.notes}</Fact>
          </ShowIf>
        </dl>

        <ShowIf condition={!!invoice || !!onCancel}>
          <div className="flex flex-col gap-3 max-md:sticky max-md:bottom-16 max-md:-mx-5 max-md:border-t max-md:border-hairline-soft max-md:bg-canvas max-md:p-4">
            <ShowIf condition={!!invoice}>
              <div className="flex flex-col gap-3 sm:flex-row sm:*:flex-1">
                <Button asChild variant="secondary">
                  <Link href={invoiceHref}>
                    <ReceiptText aria-hidden="true" />
                    Invoice
                  </Link>
                </Button>
                <ShowIf condition={canPay}>
                  <Button asChild>
                    <Link href={`${invoiceHref}?pay=1`}>
                      <Banknote aria-hidden="true" />
                      Record payment
                    </Link>
                  </Button>
                </ShowIf>
              </div>
            </ShowIf>
            <ShowIf condition={!!onCancel}>
              <BaseButton variant="secondary" onClick={onCancel}>
                <X aria-hidden="true" />
                Cancel order
              </BaseButton>
            </ShowIf>
          </div>
        </ShowIf>
      </Panel>

      <div className="min-w-0 lg:order-1 lg:col-span-3">
        <DeliveryMap order={order} />
      </div>
    </div>
  );
}

function Fact(props: { label: string; children: ReactNode }) {
  const { label, children } = props;
  return (
    <div className="flex items-start justify-between gap-4 border-t border-hairline-soft py-3 first:border-t-0">
      <dt className="text-body-sm text-muted">{label}</dt>
      <dd className="min-w-0 text-right text-title-sm font-semibold break-words tabular-nums">
        {children}
      </dd>
    </div>
  );
}

function lookOf(status: TSalesOrderDetail["status"]) {
  if (status === "DELIVERED" || status === "PARTLY_DELIVERED") {
    return { mark: Check, circle: "bg-success text-canvas" };
  }
  if (status === "OUT_FOR_DELIVERY") return { mark: Truck, circle: "bg-primary text-on-primary" };
  if (status === "CONFIRMED" || status === "PICKING" || status === "PACKED") {
    return { mark: Package, circle: "bg-ink text-canvas" };
  }
  return { mark: X, circle: "bg-surface-strong text-ink" };
}

function headlineOf(order: TSalesOrderDetail) {
  const shop = order.shop.name;
  const all = formatCount(order.pieces);
  const taken = order.items.reduce((sum, item) => sum + (item.quantityAccepted ?? 0), 0);
  const headlines: Record<TSalesOrderDetail["status"], string> = {
    PENDING: `${shop} waits for a yes`,
    CONFIRMED: `${all} pieces are held for ${shop}`,
    PICKING: `Being picked for ${shop}`,
    PACKED: `Packed for ${shop}`,
    OUT_FOR_DELIVERY: `On the way to ${shop}`,
    DELIVERED: `${shop} took all ${all}`,
    PARTLY_DELIVERED: `${shop} took ${formatCount(taken)} of ${all}`,
    DELIVERY_FAILED: `Could not deliver to ${shop}`,
    RETURNED: `${shop} sent it back`,
    CANCELLED: "This order is cancelled",
  };
  return headlines[order.status];
}
