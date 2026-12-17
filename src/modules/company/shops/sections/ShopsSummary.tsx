import { StatCard } from "@/components/StatCard";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { isOverdue, isOverLimit } from "../shop-credit";
import type { TShop } from "../shops.types";

type TShopsSummaryProps = {
  shops: TShop[];
};

export function ShopsSummary(props: TShopsSummaryProps) {
  const { shops } = props;
  const totalDue = shops.reduce((sum, shop) => sum + shop.due, 0);
  const overdue = shops.filter(isOverdue).length;
  const overLimit = shops.filter(isOverLimit).length;

  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      <li>
        <StatCard
          label="Total shop dues"
          value={formatBdt(totalDue)}
          hint="Money shops still owe"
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
