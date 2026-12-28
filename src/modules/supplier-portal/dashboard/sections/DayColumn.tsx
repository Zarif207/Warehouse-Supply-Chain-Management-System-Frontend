import { Check } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { cn } from "@/lib/cn";
import { addDays } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import {
  formatLongDay,
  goodOf,
  openGoods,
  outstandingOf,
  piecesOf,
  portalPill,
} from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import type { TPortalAnswerChoice } from "../../purchase-orders/sections/PortalAnswerModal";

const PACKS_SHOWN = 24;
const DASHES = 16;

const weekdayName = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" });

type TDayColumnProps = {
  order: TPortalOrder;
  today: string;
  // The first stop on the road carries the truck.
  isFirst: boolean;
  onAnswer: (choice: TPortalAnswerChoice) => void;
};

// One order under its day on the road (18.2).
export function DayColumn(props: TDayColumnProps) {
  const { order, today, isFirst, onAnswer } = props;
  const asking = order.status === "APPROVED";
  const date = (asking ? order.requestedDeliveryDate : order.promisedDeliveryDate)?.slice(0, 10);
  const isDue = !asking && date !== undefined && date <= today;

  return (
    <div className="group/day flex min-w-0 flex-col gap-3">
      <div className="relative flex h-14 items-end">
        <Road />
        <span
          className={cn(
            "relative ml-4 size-6 rounded-full shadow-card",
            asking && "bg-primary-soft",
            isDue && "bg-primary ring-4 ring-primary-soft",
            !asking && !isDue && "bg-canvas",
          )}
        />
        <ShowIf condition={isFirst}>
          <TruckMark
            first="fill-primary"
            second="fill-ink"
            wheel="stroke-ink"
            className="absolute top-0 left-12 w-18"
          />
        </ShowIf>
      </div>
      <p
        className={cn("flex flex-wrap items-baseline gap-x-2 px-4", asking && "text-primary-text")}
      >
        <span className="text-title-md font-semibold">
          {date ? formatLongDay(date) : "No date yet"}
        </span>
        <span className={cn("text-caption-sm", !asking && "text-muted")}>
          {dayNote(date, today, asking)}
        </span>
      </p>
      <DayCard order={order} onAnswer={onAnswer} />
    </div>
  );
}

// The road runs on across the gap to the next column, and ends at the last one of its row.
function Road() {
  return (
    <span
      aria-hidden="true"
      className="absolute -right-4 bottom-1.5 left-0 flex h-3 overflow-hidden group-first/day:rounded-l-full group-last/day:right-0 group-last/day:rounded-r-full max-md:right-0 max-md:rounded-full md:max-xl:group-even/day:right-0 xl:group-nth-[3n]/day:right-0"
    >
      {Array.from({ length: DASHES }, (_, index) => (
        <span
          key={index}
          className={cn("flex-1", index % 2 ? "bg-hairline-soft" : "bg-hairline")}
        />
      ))}
    </span>
  );
}

function DayCard(props: { order: TPortalOrder; onAnswer: (choice: TPortalAnswerChoice) => void }) {
  const { order, onAnswer } = props;
  const asking = order.status === "APPROVED";
  const pill = portalPill(order);
  const openLines = order.items.filter((line) => line.quantityOutstanding > 0);
  // The lead already names a single open product, so it needs no line under its packs.
  const isNamed = !asking && openLines.length === 1;
  const status = statusLine(order);

  return (
    <article
      className={cn(
        "flex flex-1 flex-col gap-4 rounded-md p-4 shadow-card",
        asking ? "bg-primary-soft" : "bg-canvas",
      )}
    >
      <header className="flex items-center justify-between gap-2">
        <h3 className="text-title-md">{order.poNumber}</h3>
        <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
      </header>
      <p className="font-semibold">{leadText(order)}</p>
      <div className="flex min-h-36 flex-1 flex-col justify-center gap-3">
        {order.items.map((line) => {
          const quantity = asking ? line.quantityOrdered : line.quantityOutstanding;
          if (!quantity) return null;
          const tone = toneOf(line.product.name);
          const count = Math.min(quantity, PACKS_SHOWN);
          return (
            <div key={line.id}>
              <div className="flex flex-wrap items-center gap-1" aria-hidden="true">
                {Array.from({ length: count }, (_, index) => (
                  <PackArt
                    key={index}
                    kind={packKindOf(line.product.name)}
                    className={cn("size-5", tone.art)}
                  />
                ))}
                <ShowIf condition={quantity > count}>
                  <span className="text-caption-sm text-muted">
                    +{formatCount(quantity - count)}
                  </span>
                </ShowIf>
              </div>
              <ShowIf condition={!isNamed}>
                <p className="text-caption-sm text-muted">
                  {formatCount(quantity)} {line.product.name}
                </p>
              </ShowIf>
            </div>
          );
        })}
      </div>
      <ShowIf condition={status !== ""}>
        <p className="flex items-center gap-2 text-caption-sm text-success">
          <Check className="size-4 shrink-0" aria-hidden="true" />
          {status}
        </p>
      </ShowIf>
      <footer className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-caption-sm text-muted">Order amount</p>
          <p className="text-title-md">{formatMoney(order.totalAmount)}</p>
        </div>
        {asking ? (
          <div className="flex gap-2">
            <BaseButton variant="secondary" onClick={() => onAnswer("no")}>
              Say no
            </BaseButton>
            <BaseButton onClick={() => onAnswer("yes")}>Say yes</BaseButton>
          </div>
        ) : (
          <BaseButton variant="secondary" asChild>
            <Link href={`/portal/purchase-orders/${order.id}`}>Open</Link>
          </BaseButton>
        )}
      </footer>
    </article>
  );
}

function dayNote(date: string | undefined, today: string, asking: boolean) {
  const who = asking ? "they want it" : "you promised";
  if (!date) return asking ? "They want it" : "You promised";
  if (date === today) return `Today, ${who}`;
  if (date === addDays(today, 1)) return `Tomorrow, ${who}`;
  if (date < today) return asking ? "They wanted it" : `Was due, ${who}`;
  return `${weekdayName.format(new Date(date))}, ${who}`;
}

function leadText(order: TPortalOrder) {
  if (order.status === "APPROVED") return `Can you bring ${formatCount(piecesOf(order))} pieces?`;
  const isPartly = order.status === "PARTLY_RECEIVED" && outstandingOf(order) > 0;
  return `Bring ${openGoods(order)}${isPartly ? " still open" : ""}`;
}

// What already happened on an order that is not waiting for an answer.
function statusLine(order: TPortalOrder) {
  if (order.status === "ACCEPTED" && order.promisedDeliveryDate) return "You said yes to this day";
  const arrived = order.receipts.at(-1)?.receivedAt;
  if (order.status !== "PARTLY_RECEIVED" || !arrived) return "";
  return `${formatCount(goodOf(order))} good pieces taken on ${formatLongDay(arrived)}`;
}
