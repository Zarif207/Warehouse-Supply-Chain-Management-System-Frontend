import { Avatar } from "@/components/Avatar";
import { Link } from "@/components/navigation/Link";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { compareMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import type { TShop } from "../customers.types";
import { canStillBuy, formatAmount, usedShare } from "../shop-labels";

const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export function ShopCards(props: { shops: TShop[]; base: string }) {
  const { shops, base } = props;
  return (
    <ul className={grid} aria-label="Shops">
      {shops.map((shop) => (
        <li key={shop.id} className="min-w-0">
          <ShopCard shop={shop} href={`${base}/customers/${shop.id}`} />
        </li>
      ))}
    </ul>
  );
}

// One per row on a phone with the ring at the left; a column from the small screen up.
function ShopCard(props: { shop: TShop; href: string }) {
  const { shop, href } = props;
  const owes = compareMoney(shop.due, "0") > 0;
  const place = [shop.contactPerson, shop.area].filter(Boolean).join(", ");

  return (
    <Link
      href={href}
      className="flex h-full items-center gap-4 rounded-md border border-hairline bg-canvas p-4 transition-colors hover:border-ink sm:flex-col sm:gap-3 sm:p-5 sm:text-center"
    >
      <CreditRing shop={shop} />
      <span className="flex min-w-0 flex-1 flex-col sm:w-full sm:flex-none sm:items-center">
        <span className="max-w-full truncate text-title-md">{shop.name}</span>
        <span className="max-w-full truncate text-body-sm text-muted">{place || shop.phone}</span>
        {shop.isActive ? null : (
          <StatusPill tone="neutral" className="mt-1">
            Not used now
          </StatusPill>
        )}
      </span>
      <span className="flex shrink-0 flex-col gap-2 text-right tabular-nums sm:mt-auto sm:w-full sm:flex-row sm:gap-0 sm:divide-x sm:divide-hairline-soft sm:border-t sm:border-hairline-soft sm:pt-3 sm:text-center">
        <span className="flex flex-col sm:flex-1">
          <span className="text-caption-sm text-muted">Owes</span>
          <span className={cn("text-title-md", shop.isOverdue && owes && "text-error-strong")}>
            {owes ? formatAmount(shop.due) : "Nothing"}
          </span>
        </span>
        <span className="flex flex-col sm:flex-1">
          <span className="text-caption-sm text-muted">Can still buy</span>
          <span className="text-title-md">{formatAmount(canStillBuy(shop))}</span>
        </span>
      </span>
    </Link>
  );
}

const radius = 42;
const round = 2 * Math.PI * radius;

// The part of the credit limit in use, around the letters of the shop.
function CreditRing(props: { shop: TShop }) {
  const { shop } = props;
  const share = usedShare(shop);
  const tone = toneOf(shop.name);

  return (
    <span className="relative flex size-18 shrink-0 items-center justify-center sm:size-24">
      <svg viewBox="0 0 96 96" aria-hidden="true" className="absolute inset-0 -rotate-90">
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          strokeWidth="8"
          className="stroke-surface-strong"
        />
        {share > 0 ? (
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${(share / 100) * round} ${round}`}
            className={shop.isOverdue ? "stroke-error-strong" : "stroke-ink"}
          />
        ) : null}
      </svg>
      <Avatar
        name={shop.name}
        className={cn("size-12 text-title-md sm:size-16", tone.ground, tone.art)}
      />
      <span className="sr-only">
        {share} percent of the credit limit in use
        {shop.isOverdue ? ", a bill is late" : ""}
      </span>
    </span>
  );
}

export function ShopCardsSkeleton(props: { count?: number }) {
  const { count = 8 } = props;
  return (
    <div className={grid} aria-busy="true" aria-label="Loading shops">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 rounded-md border border-hairline bg-canvas p-4 sm:flex-col sm:gap-3 sm:p-5"
        >
          <Skeleton className="size-18 shrink-0 rounded-full sm:size-24" />
          <div className="flex flex-1 flex-col gap-2 sm:w-full sm:flex-none sm:items-center">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
          <Skeleton className="h-10 w-16 sm:w-full" />
        </div>
      ))}
    </div>
  );
}

// What the ring colours mean, and how many of the shops are on screen.
export function ShopLegend(props: { shown: number; total: number }) {
  const { shown, total } = props;
  return (
    <div className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas px-4 py-3 text-body-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-4 rounded-full bg-ink" aria-hidden="true" />
          Credit in use
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-4 rounded-full bg-error-strong" aria-hidden="true" />
          In use, and a bill is late
        </li>
      </ul>
      <p className="tabular-nums">
        {shown} of {total} {total === 1 ? "shop" : "shops"}, amounts in BDT
      </p>
    </div>
  );
}
