import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { PackArt } from "@/components/art/PackArt";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { StatusPill } from "@/components/status/StatusPill";
import { TimeLine, type TTimeLineStep } from "@/components/TimeLine";
import { cn } from "@/lib/cn";
import { formatDayMonth, formatMoment, formatWeekday } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { compareMoney, formatMoney, multiplyMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import {
  orderProgress,
  orderStops,
  salesOrderStatusLabels,
  salesOrderTones,
} from "../sales-order-status";
import type { TSalesOrderDetail } from "../sales-orders.types";

type TSummaryProps = {
  order: TSalesOrderDetail;
  base: string;
  bannerLabel: string;
  bannerAmount: string;
  bannerDetail: string;
  children: ReactNode;
  isDelivered?: boolean;
  historyLast?: string;
  // Who took the goods to the shop, once it is known.
  broughtBy?: string;
};

export function SalesOrderSummary(props: TSummaryProps) {
  const { order, base, bannerLabel, bannerAmount, bannerDetail, children, isDelivered } = props;
  const progress = orderProgress(order);
  const next = Math.min(progress.stop + 1, orderStops.length - 1);
  const history: TTimeLineStep[] = order.statusHistory.map((entry) => ({
    id: entry.id,
    title: [
      entry.changedBy?.name,
      salesOrderStatusLabels[entry.toStatus as keyof typeof salesOrderStatusLabels] ??
        entry.toStatus,
    ]
      .filter(Boolean)
      .join(" · "),
    description: [formatMoment(entry.createdAt), entry.reason].filter(Boolean).join(", "),
    state: "done" as const,
  }));
  if (!history.length)
    history.push({
      title: `${order.enteredBy.name} entered it`,
      description: formatMoment(order.createdAt),
      state: "done",
    });
  if (props.historyLast) history.push({ title: props.historyLast, state: "current" });
  const facts = [
    [
      "Shop",
      <Link key="shop" className="underline" href={`${base}/customers/${order.shop.id}`}>
        {order.shop.name}
      </Link>,
    ],
    [
      "Contact",
      [order.shop.contactPerson, order.shop.phone].filter(Boolean).join(", ") || "Not set",
    ],
    ["Deliver to", order.deliveryAddress ?? order.shop.address ?? order.shop.area ?? "Not set"],
    ["From", `${order.warehouse.name} (${order.warehouse.code})`],
    [
      "Wanted by",
      order.requestedDeliveryDate ? formatWeekday(order.requestedDeliveryDate) : "No day asked",
    ],
    ["Entered by", `${order.enteredBy.name}, ${formatDayMonth(order.createdAt)}`],
    ...(order.confirmedBy ? [["Confirmed by", order.confirmedBy.name]] : []),
    ...(props.broughtBy ? [["Brought by", props.broughtBy]] : []),
    ...(order.deliveredAt ? [["Delivered", formatMoment(order.deliveredAt)]] : []),
    ["Note", order.notes ?? "None"],
  ];
  return (
    <>
      <PageHeader
        title={order.soNumber}
        crumbs={[
          { label: "Sales orders", href: `${base}/sales-orders` },
          { label: order.shop.name, href: `${base}/customers/${order.shop.id}` },
        ]}
        badge={
          <StatusPill tone={salesOrderTones[order.status]}>
            {salesOrderStatusLabels[order.status]}
          </StatusPill>
        }
      />
      <Panel className="overflow-x-auto px-5 py-4">
        <ol className="flex min-w-max items-center gap-3" aria-label="Order journey">
          {orderStops.map((step, index) => (
            <li key={step} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-full text-caption-sm",
                  index <= progress.stop
                    ? "bg-primary-soft text-primary-text"
                    : index === next && !progress.isEnded
                      ? "bg-primary text-on-primary"
                      : "bg-surface-strong text-muted",
                )}
              >
                {index <= progress.stop ? <Check className="size-4" /> : index + 1}
              </span>
              <span className={cn("text-caption-sm", index === next && "font-semibold")}>
                {step}
              </span>
              {index < orderStops.length - 1 ? (
                <span
                  className={cn(
                    "ml-1 h-px min-w-5 flex-1",
                    index < next ? "bg-primary/40" : "bg-hairline",
                  )}
                />
              ) : null}
            </li>
          ))}
        </ol>
      </Panel>
      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <Panel className="overflow-hidden">
            <div className="bg-primary text-on-primary">
              <div className="flex items-end justify-between gap-3 p-6 sm:p-8">
                <div>
                  <p className="font-semibold">{bannerLabel}</p>
                  <p className="text-3xl font-semibold sm:text-5xl">
                    {bannerAmount} <span className="text-body-md">{bannerDetail}</span>
                  </p>
                </div>
                <div className="hidden items-end gap-3 sm:flex">
                  <TruckMark
                    first="fill-canvas"
                    second="fill-ink"
                    wheel="stroke-ink"
                    className="w-28"
                  />
                  <ShopArt
                    awning="text-primary-soft"
                    goods={order.items.map((item) => ({ name: item.product.name, category: null }))}
                    className="w-24"
                  />
                </div>
              </div>
              <div className="road h-4" />
            </div>
          </Panel>
          <Panel className="overflow-hidden">
            <h2 className="px-6 py-4 text-title-md">Products</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-body-sm">
                <thead className="text-muted">
                  <tr>
                    <th className="px-4 py-3 text-left font-normal sm:px-6">Product</th>
                    <th className="px-2 py-3 text-right font-normal sm:px-3">
                      {isDelivered ? "Pieces taken" : "Pieces"}
                    </th>
                    <th className="px-3 py-3 text-right font-normal max-sm:hidden">
                      Selling price
                    </th>
                    <th className="px-4 py-3 text-right font-normal sm:px-6">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item) => {
                    const quantity = isDelivered ? item.quantityAccepted : item.quantityOrdered;
                    const tone = toneOf(item.product.name);
                    return (
                      <tr key={item.id} className="border-t border-hairline-soft">
                        <td className="px-4 py-3 sm:px-6">
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                "flex size-11 shrink-0 items-center justify-center rounded-sm",
                                tone.ground,
                              )}
                            >
                              <PackArt
                                kind={packKindOf(item.product.name)}
                                className={cn("size-7", tone.art)}
                              />
                            </span>
                            <div>
                              <p className="font-semibold">{item.product.name}</p>
                              <p className="text-caption-sm text-muted">{item.product.sku}</p>
                              <p className="text-caption-sm text-muted sm:hidden">
                                {formatMoney(item.unitSellingPrice)} each
                              </p>
                            </div>
                            <div
                              className="hidden flex-wrap items-center gap-1 lg:flex"
                              aria-hidden="true"
                            >
                              {Array.from({ length: Math.min(quantity ?? 0, 6) }, (_, index) => (
                                <PackArt
                                  key={index}
                                  kind={packKindOf(item.product.name)}
                                  className={cn("size-4", tone.art)}
                                />
                              ))}
                              {(quantity ?? 0) > 6 ? (
                                <span className="text-muted">
                                  +{formatCount((quantity ?? 0) - 6)}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </td>
                        <td className="px-2 py-3 text-right sm:px-3">
                          {quantity === null ? "Not recorded" : formatCount(quantity)}
                        </td>
                        <td className="px-3 py-3 text-right whitespace-nowrap max-sm:hidden">
                          {formatMoney(item.unitSellingPrice)}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold whitespace-nowrap sm:px-6">
                          {quantity === null
                            ? "Not recorded"
                            : formatMoney(
                                isDelivered
                                  ? multiplyMoney(item.unitSellingPrice, quantity)
                                  : item.lineTotal,
                              )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col items-end gap-2 border-t border-hairline-soft p-5">
              {compareMoney(order.discountAmount, "0") > 0 ? (
                <p className="text-body-sm text-muted">
                  Discount {formatMoney(order.discountAmount)}
                </p>
              ) : null}
              <p>
                <span className="mr-4 text-muted">Total</span>
                <strong className="text-display-md">{formatMoney(order.totalAmount)}</strong>
              </p>
            </div>
          </Panel>
          <Panel className="flex-1 p-6">
            <h2 className="mb-4 text-title-md">Details</h2>
            <dl className={cn("grid gap-4 text-body-sm", isDelivered && "xl:grid-cols-2")}>
              {facts.map(([label, value], index) => (
                <div key={index} className="flex justify-between gap-3">
                  <dt className="shrink-0 text-muted">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          {children}
          <Panel className="flex-1 p-6">
            <h2 className="mb-4 text-title-md">History</h2>
            <TimeLine label="History" steps={history} />
          </Panel>
        </div>
      </div>
    </>
  );
}
