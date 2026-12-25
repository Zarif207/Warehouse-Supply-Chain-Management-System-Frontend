import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { todayInDhaka } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { formatLongDay } from "../../portal-orders";
import type { TPortalDashboard, TPortalOrder } from "../../portal.types";

type TPortalStatsProps = {
  dashboard: TPortalDashboard;
  companyName: string;
  oldestSentAt: string | null;
  // The newest orders, for the next promised day.
  orders: TPortalOrder[];
};

// A sideways row on a phone, three cards from a tablet up.
const row = "-mx-4 flex snap-x gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0";
const card = "min-w-64 snap-start rounded-md border border-hairline bg-canvas px-5 py-4 sm:min-w-0";

export function PortalStats(props: TPortalStatsProps) {
  const { dashboard, companyName, oldestSentAt, orders } = props;
  const { newOrders, acceptedOrders, due } = dashboard;
  const nextDay = orders
    .filter((order) => order.status === "ACCEPTED" || order.status === "PARTLY_RECEIVED")
    .flatMap((order) => order.promisedDeliveryDate ?? [])
    .sort()[0];

  return (
    <div className={row}>
      <Stat
        label="Waits for your answer"
        value={countOrders(newOrders)}
        hint={newOrders > 0 ? sentAgo(oldestSentAt) : "Nothing waits for you"}
        isAsking={newOrders > 0}
        href="/portal/purchase-orders?show=answer"
      />
      <Stat
        label="You promised"
        value={countOrders(acceptedOrders)}
        hint={acceptedOrders > 0 ? nextDelivery(nextDay) : "Nothing to bring"}
        href="/portal/purchase-orders?show=accepted"
      />
      <Stat
        label={`${companyName} owes you`}
        value={formatMoney(due)}
        hint={Number(due) > 0 ? "For the good pieces they took" : "Nothing is owed now"}
      />
    </div>
  );
}

function countOrders(count: number) {
  return count === 1 ? "1 order" : `${count} orders`;
}

function sentAgo(sentAt: string | null) {
  if (!sentAt) return "";
  const days = Math.floor((Date.now() - Date.parse(sentAt)) / 86_400_000);
  if (days < 1) return "Sent today";
  return days === 1 ? "Sent yesterday" : `Sent ${days} days ago`;
}

function nextDelivery(day: string | undefined) {
  if (!day) return "Goods to bring";
  return day === todayInDhaka() ? "To bring today" : `Next on ${formatLongDay(day)}`;
}

type TStatProps = {
  label: string;
  value: ReactNode;
  hint: string;
  isAsking?: boolean;
  href?: string;
};

function Stat(props: TStatProps) {
  const { label, value, hint, isAsking = false, href } = props;
  const body = (
    <>
      <span className="block text-caption text-muted">{label}</span>
      <span className={cn("block text-display-xl tabular-nums", isAsking && "text-primary-text")}>
        {value}
      </span>
      <span className="block min-h-5 text-body-sm text-muted">{hint}</span>
    </>
  );

  return href ? (
    <Link href={href} className={cn(card, "hover:border-ink")}>
      {body}
    </Link>
  ) : (
    <div className={card}>{body}</div>
  );
}

export function PortalStatsSkeleton() {
  return (
    <div className={row} aria-busy="true" aria-label="Loading your numbers">
      <Skeleton className="h-28 min-w-64 rounded-md sm:min-w-0" />
      <Skeleton className="h-28 min-w-64 rounded-md sm:min-w-0" />
      <Skeleton className="h-28 min-w-64 rounded-md sm:min-w-0" />
    </div>
  );
}
