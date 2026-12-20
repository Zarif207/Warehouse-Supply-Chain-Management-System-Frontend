import { Badge } from "@/components/ui/badge";
import { salesOrderStatusLabels } from "../sales-order-status";
import type { TSalesOrderStatus } from "../sales-orders.types";

type TSalesOrderStatusBadgeProps = {
  status: TSalesOrderStatus;
};

export function SalesOrderStatusBadge(props: TSalesOrderStatusBadgeProps) {
  const { status } = props;

  return <Badge variant={getVariant(status)}>{salesOrderStatusLabels[status]}</Badge>;
}

// The text always names the status; the colour only adds emphasis.
function getVariant(status: TSalesOrderStatus) {
  if (status === "cancelled" || status === "delivery_failed") return "error";
  if (status === "picking" || status === "out_for_delivery") return "primary";
  if (status === "pending") return "outline";
  return "neutral";
}
