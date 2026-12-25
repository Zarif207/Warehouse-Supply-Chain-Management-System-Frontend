import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { compareMoney, formatMoney } from "@/lib/money";
import type { TShop } from "../customers.types";
import { formatAmount, usedShare } from "../shop-labels";

type TShopCreditProps = {
  shop: TShop;
  ledgerHref: string;
  // Only the owner and a manager change the terms; without it there is no "Change".
  onChange?: () => void;
  className?: string;
};

export function ShopCredit(props: TShopCreditProps) {
  const { shop, ledgerHref, onChange, className } = props;
  const isRed = shop.isOverdue || compareMoney(shop.due, shop.creditLimit) > 0;
  const days = shop.paymentTermsDays;

  return (
    <Panel className={cn("flex flex-col gap-4 p-5 sm:p-6", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md font-semibold">Credit</h2>
        {onChange ? (
          <BaseButton
            variant="tertiary"
            size="sm"
            className="-mr-2 px-2 underline"
            onClick={onChange}
          >
            Change
          </BaseButton>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <div aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-surface-strong">
          <div
            className={cn("h-full", isRed ? "bg-error" : "bg-ink")}
            style={{ width: `${usedShare(shop)}%` }}
          />
        </div>
        <p className="flex justify-between gap-3 text-body-sm text-muted tabular-nums">
          <span>
            <span className="font-semibold text-ink">{formatAmount(shop.due)}</span> in use
          </span>
          <span>
            <span className="font-semibold text-ink">{formatAmount(shop.creditLimit)}</span> limit
          </span>
        </p>
      </div>
      <dl className="flex flex-col gap-3 border-t border-hairline-soft pt-4">
        <Fact
          label="Time to pay"
          value={days > 0 ? `${days} days after delivery` : "On delivery"}
        />
        <Fact
          label="Home warehouse"
          value={
            shop.homeWarehouse ? `${shop.homeWarehouse.name} (${shop.homeWarehouse.code})` : "None"
          }
        />
        <Fact label="Sold by" value={shop.assignedSr?.name ?? "Nobody yet"} />
        {compareMoney(shop.balance, "0") > 0 ? (
          <Fact label="Paid ahead" value={formatMoney(shop.balance)} />
        ) : null}
      </dl>
      <Button asChild variant="secondary">
        <Link href={ledgerHref}>Bills and payments</Link>
      </Button>
    </Panel>
  );
}

function Fact(props: { label: string; value: string }) {
  const { label, value } = props;
  return (
    <div className="flex flex-col">
      <dt className="text-body-sm text-muted">{label}</dt>
      <dd className="font-semibold break-words">{value}</dd>
    </div>
  );
}
