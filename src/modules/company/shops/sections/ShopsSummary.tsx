import { StatCard } from "@/components/StatCard";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, formatMoney } from "@/lib/money";
import { getBalanceDue, hasDue, isOverdue, isOverLimit } from "../shop-credit";
import type { TShop } from "../shops.types";

type TShopsSummaryProps = {
  // The shops loaded so far. The backend has no totals for the whole list yet.
  shops: TShop[];
};

export function ShopsSummary(props: TShopsSummaryProps) {
  const { shops } = props;
  const totalDue = addMoney("0", ...shops.filter(hasDue).map(getBalanceDue));
  const overdue = shops.filter(isOverdue).length;
  const overLimit = shops.filter(isOverLimit).length;

  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      <li>
        <StatCard
          label="Total shop dues"
          value={formatMoney(totalDue)}
          hint="Money the loaded shops still owe"
        />
      </li>
      <li>
        <StatCard
          label="Overdue shops"
          value={formatCount(overdue)}
          hint="Past their payment days"
          isProblem={overdue > 0}
        />
      </li>
      <li>
        <StatCard
          label="Over credit limit"
          value={formatCount(overLimit)}
          hint="Due is above the limit"
          isProblem={overLimit > 0}
        />
      </li>
    </ul>
  );
}
