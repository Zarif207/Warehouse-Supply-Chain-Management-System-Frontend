import { Link } from "@/components/navigation/Link";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { compareMoney, formatMoney } from "@/lib/money";
import { ShopFront, shopAwning } from "../art/ShopFront";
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
function ShopCard(props: { shop: TShop; href: string }) {
  const { shop, href } = props;
  const owes = compareMoney(shop.due, "0") > 0;
  const share = usedShare(shop);
  return (
    <Link
      href={href}
      className={cn(
        "flex min-h-100 h-full flex-col gap-5 rounded-md p-4 shadow-card transition-colors hover:bg-surface-soft",
        owes ? "bg-primary-soft" : "bg-canvas",
      )}
    >
      <ShopFront name={shop.name} awning={shopAwning(shop.name)} className="mx-auto max-w-64" />
      <div>
        <p className="text-title-sm font-semibold">{shop.contactPerson ?? shop.name}</p>
        <p className="text-caption-sm text-muted">
          {[shop.area, shop.phone].filter(Boolean).join(", ")}
        </p>
        {!shop.isActive ? <StatusPill tone="neutral">Not used now</StatusPill> : null}
      </div>
      <div className="mt-auto">
        <p className="text-caption-sm text-muted">Owes</p>
        <p className={cn("text-display-sm", shop.isOverdue && "text-error-strong")}>
          {owes ? formatMoney(shop.due) : "Nothing"}
        </p>
        <p
          className={cn(
            "text-caption-sm",
            shop.isOverdue
              ? "text-error-strong"
              : owes && shop.oldestUnpaidDays !== null
                ? "font-semibold text-warning"
                : "text-muted",
          )}
        >
          {owes
            ? shop.oldestUnpaidDays !== null
              ? `Oldest bill ${shop.oldestUnpaidDays} ${shop.oldestUnpaidDays === 1 ? "day" : "days"} old, ${shop.isOverdue ? "late" : "not late"}`
              : shop.isOverdue
                ? "A bill is late"
                : "Open amount"
            : "No open bill"}
        </p>
      </div>
      <div className="mt-4">
        <div
          role="progressbar"
          aria-label="Credit in use"
          aria-valuenow={share}
          aria-valuemin={0}
          aria-valuemax={100}
          className={cn(
            "h-2 overflow-hidden rounded-full",
            owes ? "bg-canvas" : "bg-surface-strong",
          )}
        >
          <div className="h-full rounded-full bg-primary" style={{ width: `${share}%` }} />
        </div>
        <dl className="mt-2 flex flex-col gap-1 text-body-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-muted">Can still buy</dt>
            <dd className="font-semibold">{formatAmount(canStillBuy(shop))}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted">Limit</dt>
            <dd>{formatAmount(shop.creditLimit)}</dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}
export function ShopCardsSkeleton(props: { count?: number }) {
  const { count = 4 } = props;
  return (
    <div className={grid} aria-busy="true" aria-label="Loading shops">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex min-h-100 flex-col gap-5 rounded-md bg-canvas p-4 shadow-card"
        >
          <Skeleton className="h-44 w-full rounded-md" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="mt-auto h-12 w-1/2" />
          <Skeleton className="h-8 w-full" />
        </div>
      ))}
    </div>
  );
}
export function ShopLegend(props: { shown: number; total: number }) {
  const { shown, total } = props;
  return (
    <div className="flex flex-col gap-2 border-t border-hairline-soft px-4 py-3 text-caption-sm text-muted sm:flex-row sm:justify-between">
      <p>
        {shown} of {total} {total === 1 ? "shop" : "shops"}, amounts in BDT
      </p>
      <p>The pink bar is the credit in use</p>
    </div>
  );
}
