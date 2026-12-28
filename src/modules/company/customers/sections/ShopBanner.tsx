import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";
import { addDays, formatDate, formatDayMonth, todayInDhaka } from "@/lib/formatDate";
import { addMoney, compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import type { TShop, TShopBill } from "../customers.types";
import { dayInDhaka, isOpenBill } from "../shop-history";

type TShopBannerProps = { shop: TShop; bills?: TShopBill[]; base: string };
export function ShopBanner(props: TShopBannerProps) {
  const { shop, bills, base } = props;
  const bill = bills
    ?.filter(isOpenBill)
    .sort((a, b) => (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"))[0];
  const today = todayInDhaka();
  const dueDay = bill?.dueDate?.slice(0, 10);
  const delivered = bill?.deliveredAt ? dayInDhaka(bill.deliveredAt) : null;
  const days = dueDay ? Math.round((Date.parse(dueDay) - Date.parse(today)) / 86400000) : null;
  const term =
    dueDay && delivered
      ? Math.round((Date.parse(dueDay) - Date.parse(delivered)) / 86400000)
      : null;
  const hasDue = compareMoney(shop.due, "0") > 0;
  const calendar =
    delivered && term !== null && term >= 0 && term <= 30
      ? Array.from({ length: term + 1 }, (_, index) => addDays(delivered, index))
      : [];
  const paid = bill
    ? Math.max(
        0,
        Math.min(100, (Number(bill.amountPaid) / Math.max(Number(bill.totalAmount), 1)) * 100),
      )
    : 0;
  return (
    <>
      <Panel className="overflow-hidden">
        <div className="bg-primary text-on-primary">
          <div className="flex items-center justify-between gap-4 px-6 pt-5">
            <div>
              <p className="font-semibold">
                {!hasDue
                  ? "To pay"
                  : `${days === null ? shop.name : days < 0 ? "Days late to pay" : "Days left to pay"} ${formatMoney(shop.due)}`}
              </p>
              <p className="text-display-xl">
                {!hasDue ? "Nothing" : days === null ? formatMoney(shop.due) : Math.abs(days)}{" "}
                {hasDue && days !== null && term !== null ? (
                  <span className="text-title-sm">of {term} days</span>
                ) : null}
              </p>
              {hasDue && days === null ? (
                <p className="text-body-sm">
                  {shop.isOverdue ? "A bill is late" : "No due date available"}
                </p>
              ) : null}
              {!hasDue ? (
                <p className="text-body-sm">The days to pay start when goods arrive.</p>
              ) : null}
            </div>
            <TruckMark
              first="fill-canvas"
              second="fill-ink"
              wheel="stroke-ink"
              className="hidden w-32 sm:block"
            />
          </div>
          {calendar.length ? (
            <div className="grid grid-cols-6 gap-1 px-6 py-4 sm:flex sm:flex-wrap">
              {calendar.map((day, index) => (
                <span key={day} className="flex min-w-8 flex-1 flex-col gap-1 text-center">
                  <span
                    className={cn(
                      "rounded-sm px-1 py-2 text-caption-sm font-semibold",
                      day === today
                        ? "bg-canvas text-primary-text"
                        : day === dueDay
                          ? "bg-warning-soft text-warning"
                          : "bg-canvas/20",
                    )}
                  >
                    {Number(day.slice(8))}
                  </span>
                  <span className="text-micro whitespace-nowrap">
                    {day === today
                      ? "Today"
                      : index === 0
                        ? "Delivered"
                        : day === dueDay
                          ? "Pay by"
                          : day.endsWith("-01")
                            ? formatDayMonth(day).slice(2)
                            : ""}
                  </span>
                </span>
              ))}
            </div>
          ) : (
            <div className="h-5" />
          )}
          <div className="road h-4" />
        </div>
      </Panel>
      {bill ? (
        <Panel className="flex flex-col gap-4 p-5 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <Link
                className="font-semibold hover:underline"
                href={`${base}/sales-orders/${bill.id}`}
              >
                Bill for {bill.soNumber}
              </Link>
              <p className="text-caption-sm text-muted">
                {delivered ? `Delivered ${formatDate(delivered)}` : "Bill"}
              </p>
            </div>
            <p className="text-title-md">{formatMoney(bill.totalAmount)}</p>
          </div>
          <div className="flex flex-wrap gap-2 text-center text-body-sm">
            <div
              className="rounded-sm bg-success-soft p-2 font-semibold text-success"
              style={{ flexGrow: Math.max(1, paid) }}
            >
              Paid {formatMoney(bill.amountPaid)}
            </div>
            <div
              className="rounded-sm bg-warning-soft p-2 font-semibold text-warning"
              style={{ flexGrow: Math.max(1, 100 - paid) }}
            >
              Still open {formatMoney(subtractMoney(bill.totalAmount, bill.amountPaid))}
            </div>
          </div>
        </Panel>
      ) : null}
    </>
  );
}

export function ShopsDueBanner(props: { shops: TShop[]; complete: boolean }) {
  const { shops, complete } = props;
  const due = shops.reduce((sum, shop) => addMoney(sum, shop.due), "0");
  const owing = shops.filter((shop) => compareMoney(shop.due, "0") > 0);
  const late = owing.filter((shop) => shop.isOverdue).length;
  return (
    <div className="bg-primary text-on-primary">
      <div className="flex min-h-40 items-end justify-between gap-4 px-6 pt-6">
        <div className="pb-8">
          <p className="font-semibold">Shops owe you</p>
          {complete ? (
            <>
              <p className="text-display-xl">{formatMoney(due)}</p>
              <p className="text-body-sm">
                {owing.length} of {shops.length} shops.{" "}
                {late
                  ? `${late} ${late === 1 ? "shop has" : "shops have"} a late bill.`
                  : "No bill is late."}
              </p>
            </>
          ) : (
            <p className="text-title-md">See the dues of each shop below</p>
          )}
        </div>
        <div className="hidden gap-4 rounded-t-md bg-canvas px-4 pt-3 md:flex">
          {shops.slice(0, 4).map((shop, index) => (
            <ShopArt
              key={shop.id}
              awning={
                ["text-success", "text-pack-orange", "text-pack-rose", "text-info"][index % 4]
              }
              className="w-24 xl:w-28"
            />
          ))}
        </div>
      </div>
      <div className="road h-4" />
    </div>
  );
}
