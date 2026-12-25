import { Banknote, ChevronRight, Phone, Plus } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { StatusPill } from "@/components/status/StatusPill";
import { Button } from "@/components/ui/button";
import { formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { compareMoney, formatMoney } from "@/lib/money";
import { ShopFront } from "../art/ShopFront";
import type { TShop, TShopBill } from "../customers.types";
import { nextDueDay } from "../shop-history";
import { callHref } from "../shop-labels";

type TShopBannerProps = {
  shop: TShop;
  // Undefined while the bills load or when they did not.
  bills?: TShopBill[];
  base: string;
  canOrder: boolean;
  canRecord: boolean;
};

// Three buttons side by side on a phone, the icon above the word.
const action =
  "h-auto flex-col gap-1 px-2 py-3 text-center text-caption-sm whitespace-normal sm:h-12 sm:flex-row sm:gap-2 sm:px-6 sm:py-0 sm:text-title-sm";

export function ShopBanner(props: TShopBannerProps) {
  const { shop, bills, base, canOrder, canRecord } = props;
  const nextDue = bills ? nextDueDay(bills) : undefined;

  return (
    <section className="flex items-end gap-6 rounded-md bg-info-soft px-4 pt-5 sm:px-8 sm:pt-8">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-4 pb-5 sm:pb-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-1.5 text-body-sm text-muted">
            <li className="flex items-center gap-1.5">
              <Link href={`${base}/customers`} className="underline-offset-4 hover:underline">
                Shops
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </li>
            <li aria-current="page" className="font-semibold break-all text-ink">
              {shop.name}
            </li>
          </ol>
        </nav>
        <h1 className="max-w-md text-display-xl text-balance break-words md:text-4xl md:font-bold">
          {headline(shop)}
        </h1>
        <p className="text-body-md">
          {payLine(shop, nextDue)} {shop.contactPerson ?? shop.name} answers at {shop.phone}.
        </p>
        {shop.isActive ? null : <StatusPill tone="neutral">Not used now</StatusPill>}
        <div className="grid w-full auto-cols-fr grid-flow-col gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
          {canOrder ? (
            <Button asChild className={action}>
              <Link href={`${base}/sales-orders/new?customerId=${shop.id}`}>
                <Plus aria-hidden="true" />
                New order
              </Link>
            </Button>
          ) : null}
          {canRecord ? (
            <Button asChild variant="secondary" className={action}>
              <Link href={`${base}/customers/${shop.id}/payment`}>
                <Banknote aria-hidden="true" />
                Record payment
              </Link>
            </Button>
          ) : null}
          <Button asChild variant="secondary" className={action}>
            <a href={callHref(shop.phone)}>
              <Phone aria-hidden="true" />
              Call
            </a>
          </Button>
        </div>
      </div>
      <div className="hidden w-72 shrink-0 md:block xl:w-96">
        <ShopFront name={shop.name} sub={shop.address ?? shop.area ?? undefined} />
      </div>
    </section>
  );
}

function headline(shop: TShop) {
  if (compareMoney(shop.due, "0") > 0) return `${shop.name} owes ${formatMoney(shop.due)}`;
  if (compareMoney(shop.balance, "0") > 0) {
    return `${shop.name} has paid ${formatMoney(shop.balance)} ahead`;
  }
  return `${shop.name} owes nothing`;
}

function payLine(shop: TShop, nextDue: string | undefined) {
  if (compareMoney(shop.due, "0") <= 0) return "";
  if (!nextDue) return shop.isOverdue ? "A payment is late." : "";
  return nextDue < todayInDhaka()
    ? `Payment was due ${formatWeekday(nextDue)}.`
    : `Pay by ${formatWeekday(nextDue)}.`;
}
