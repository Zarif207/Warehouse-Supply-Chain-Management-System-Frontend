import { Badge } from "@/components/ui/badge";
import { formatMoney, subtractMoney } from "@/lib/money";
import {
  getBalanceDue,
  getOverdueDays,
  hasAdvance,
  hasDue,
  isOverdue,
  isOverLimit,
} from "../shop-credit";
import type { TShop } from "../shops.types";

type TShopStatusBadgeProps = {
  shop: TShop;
};

export function ShopStatusBadge(props: TShopStatusBadgeProps) {
  const { shop } = props;

  if (isOverLimit(shop)) return <Badge variant="error">Over limit</Badge>;
  if (isOverdue(shop)) return <Badge variant="error">Overdue · {getOverdueDays(shop)} days</Badge>;
  if (hasDue(shop)) return <Badge variant="outline">Unpaid</Badge>;
  if (hasAdvance(shop)) {
    return (
      <Badge variant="neutral">
        Balance {formatMoney(subtractMoney("0", getBalanceDue(shop)))}
      </Badge>
    );
  }
  return <Badge variant="neutral">Paid</Badge>;
}
