import { Badge } from "@/components/ui/badge";
import { formatBdt } from "@/lib/formatNumber";
import { getOverdueDays, isOverdue, isOverLimit } from "../shop-credit";
import type { TShop } from "../shops.types";

type TShopStatusBadgeProps = {
  shop: TShop;
};

export function ShopStatusBadge(props: TShopStatusBadgeProps) {
  const { shop } = props;

  if (isOverLimit(shop)) return <Badge variant="error">Over limit</Badge>;
  if (isOverdue(shop)) return <Badge variant="error">Overdue · {getOverdueDays(shop)} days</Badge>;
  if (shop.due > 0) return <Badge variant="outline">Unpaid</Badge>;
  if (shop.balance > 0) return <Badge variant="neutral">Balance {formatBdt(shop.balance)}</Badge>;
  return <Badge variant="neutral">Paid</Badge>;
}
