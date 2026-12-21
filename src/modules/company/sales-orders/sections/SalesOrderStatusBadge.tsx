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
  if (status === "CANCELLED" || status === "RETURNED") return "error";
  if (status === "PICKING" || status === "OUT_FOR_DELIVERY") return "primary";
  if (status === "PENDING") return "outline";
  return "neutral";
}
