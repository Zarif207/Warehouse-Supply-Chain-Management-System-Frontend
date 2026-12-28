import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatLongDay } from "../../portal-orders";
import type { TPortalDashboard, TPortalOrder } from "../../portal.types";
import { ProductArt } from "../../ProductArt";

type TPortalSummaryProps = { counts: TPortalDashboard; orders: TPortalOrder[]; today: string };

// The two counts under the banner: what waits for an answer, and what is promised (18.2).
export function PortalSummary(props: TPortalSummaryProps) {
  const { counts, orders, today } = props;
  const waiting = orders
    .filter((order) => order.status === "APPROVED")
    .toSorted((a, b) => (a.sentAt ?? "9999").localeCompare(b.sentAt ?? "9999"))[0];
  const nextDay = orders
    .filter((order) => order.status !== "APPROVED")
    .flatMap((order) => order.promisedDeliveryDate ?? [])
    .toSorted()[0];

  return (
    <div className="grid divide-y divide-hairline-soft sm:grid-cols-2 sm:divide-x sm:divide-y-0">
      <SummaryCell
        filter="answer"
        label="Waits for your answer"
        count={counts.newOrders}
        isUrgent={counts.newOrders > 0}
        note={waitingNote(waiting)}
        art={
          waiting ? (
            <span className="flex gap-1.5">
              {waiting.items.slice(0, 2).map((line) => (
                <ProductArt key={line.id} name={line.product.name} className="size-11" />
              ))}
            </span>
          ) : null
        }
      />
      <SummaryCell
        filter="accepted"
        label="You promised"
        count={counts.acceptedOrders}
        note={promiseNote(nextDay, today)}
        art={
          <TruckMark first="fill-primary" second="fill-ink" wheel="stroke-ink" className="w-20" />
        }
      />
    </div>
  );
}

type TSummaryCellProps = {
  filter: string;
  label: string;
  count: number;
  note: string;
  art: ReactNode;
  isUrgent?: boolean;
};

function SummaryCell(props: TSummaryCellProps) {
  const { filter, label, count, note, art, isUrgent = false } = props;

  return (
    <Link
      href={`/portal/purchase-orders?show=${filter}`}
      className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-surface-soft"
    >
      <div className="flex min-w-0 items-center gap-4">
        {art}
        <div className="min-w-0">
          <p className="text-body-sm text-muted">{label}</p>
          <p className={cn("text-title-lg font-semibold", isUrgent && "text-primary-text")}>
            {formatCount(count)} {count === 1 ? "order" : "orders"}
          </p>
          <p className="text-body-sm text-muted">{note}</p>
        </div>
      </div>
      <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
    </Link>
  );
}

function waitingNote(order: TPortalOrder | undefined) {
  if (!order) return "Nothing to answer";
  return order.sentAt ? `${order.poNumber}, sent ${formatLongDay(order.sentAt)}` : order.poNumber;
}

function promiseNote(day: string | undefined, today: string) {
  if (!day) return "No day promised";
  const date = day.slice(0, 10);
  if (date === today) return "To bring today";
  return date < today ? `Was due ${formatLongDay(date)}` : `Next on ${formatLongDay(date)}`;
}
