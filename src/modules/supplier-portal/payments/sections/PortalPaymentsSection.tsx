import { TruckMark } from "@/components/art/TruckMark";
import { ProductTile } from "@/components/art/ProductTile";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { StatusPill } from "@/components/status/StatusPill";
import { todayInDhaka } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { formatCount } from "@/lib/formatNumber";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";
import {
  damagedOf,
  goodOf,
  goodValueOf,
  openGoods,
  outstandingOf,
  piecesOf,
  portalDayText,
  portalPill,
  formatOrderDate,
} from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";

export function PortalPaymentsSection(props: {
  due: string;
  companyName: string;
  orders: TPortalOrder[];
  complete: boolean;
}) {
  const { due, companyName, orders, complete } = props;
  const receipts = orders
    .flatMap((order) => order.receipts)
    .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  const latest = receipts[0];
  const sorted = [...orders].sort((a, b) => Number(goodOf(b) > 0) - Number(goodOf(a) > 0));
  return (
    <div className="grid items-start gap-4 lg:grid-cols-3">
      <Panel className="flex flex-col self-stretch overflow-hidden">
        <div className="bg-primary text-on-primary">
          <div className="flex flex-col gap-5 p-6">
            <TruckMark
              first="fill-canvas"
              second="fill-ink"
              wheel="stroke-ink"
              className="mx-auto w-48 max-w-full"
            />
            <div>
              <p className="font-semibold">{companyName} owes you</p>
              <p className="text-display-xl">{formatMoney(due)}</p>
            </div>
          </div>
          <div className="road h-4" />
        </div>
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-md bg-primary-soft font-semibold text-primary-text">
              {getInitials(companyName)}
            </span>
            <div>
              <p className="font-semibold">{companyName}</p>
              <p className="text-caption-sm text-muted">Buys from you</p>
            </div>
          </div>
          {latest ? (
            <dl className="flex flex-col divide-y divide-hairline-soft text-body-sm">
              <div className="flex justify-between gap-3 py-3">
                <dt className="text-muted">Latest receipt{!complete ? " shown" : ""}</dt>
                <dd className="text-right font-semibold">
                  {latest.grnNumber}, {formatOrderDate(latest.receivedAt)}
                </dd>
              </div>
              <div className="flex justify-between gap-3 py-3">
                <dt className="text-muted">Good pieces{!complete ? " shown" : ""}</dt>
                <dd className="font-semibold">
                  {formatCount(orders.reduce((sum, order) => sum + goodOf(order), 0))}
                </dd>
              </div>
              <div className="flex justify-between gap-3 py-3">
                <dt className="text-muted">Broken, not counted{!complete ? " (shown)" : ""}</dt>
                <dd className="font-semibold">
                  {formatCount(orders.reduce((sum, order) => sum + damagedOf(order), 0))}
                </dd>
              </div>
            </dl>
          ) : null}
        </div>
        <p className="mt-auto p-5 text-caption-sm text-muted">
          Payments to you are made outside StockFlow.
        </p>
      </Panel>
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
        {sorted.length ? (
          sorted.map((order) => <MoneyOrder key={order.id} order={order} />)
        ) : (
          <Panel>
            <EmptyState title="No orders yet" />
          </Panel>
        )}
      </div>
    </div>
  );
}

function MoneyOrder({ order }: { order: TPortalOrder }) {
  const pill = portalPill(order);
  const href = `/portal/purchase-orders/${order.id}`;
  const good = goodOf(order);
  const isPartly = order.status === "PARTLY_RECEIVED" && outstandingOf(order) > 0;
  const percent = Math.min(100, (good / Math.max(1, piecesOf(order))) * 100);
  return (
    <Panel className="flex flex-col gap-4 p-5 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={href} className="font-semibold hover:underline">
            {order.poNumber}
          </Link>
          <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
          <span className="text-caption-sm text-muted">
            {isPartly ? `${openGoods(order)} still open` : portalDayText(order, todayInDhaka())}
          </span>
        </div>
        <div className="ml-auto text-right">
          <p className="text-title-md">{formatMoney(goodValueOf(order))}</p>
          <p className="text-caption-sm text-muted">Value of good pieces</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        {order.items.map((line) => (
          <div key={line.id} className="flex items-center gap-2">
            <ProductTile name={line.product.name} className="size-10" />
            <div>
              <p className="text-body-sm font-semibold">{line.product.name}</p>
              <p className="text-caption-sm text-muted">
                {good > 0
                  ? `${formatCount(line.quantityGood)} of ${formatCount(line.quantityOrdered)} good`
                  : `${formatCount(line.quantityOrdered)} ordered`}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-surface-strong"
        aria-label={`${good} of ${piecesOf(order)} good pieces`}
        role="img"
      >
        <div className="h-full bg-success" style={{ width: `${percent}%` }} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-caption-sm text-muted">Order total {formatMoney(order.totalAmount)}</p>
        <BaseButton
          asChild
          variant={order.status === "APPROVED" ? "primary" : "secondary"}
          size="sm"
        >
          <Link href={href}>
            {order.status === "APPROVED" ? "Answer" : good > 0 ? "See the result" : "Open"}
          </Link>
        </BaseButton>
      </div>
    </Panel>
  );
}
