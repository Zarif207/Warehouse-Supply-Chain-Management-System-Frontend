import { Badge } from "@/components/ui/badge";
import { purchaseOrderStatusLabels } from "../purchase-order-status";
import type { TPurchaseOrderStatus } from "../purchase-orders.types";

type TPurchaseOrderStatusBadgeProps = {
  status: TPurchaseOrderStatus;
};

export function PurchaseOrderStatusBadge(props: TPurchaseOrderStatusBadgeProps) {
  const { status } = props;

  return <Badge variant={getVariant(status)}>{purchaseOrderStatusLabels[status]}</Badge>;
}

// The text always names the status; the colour only adds emphasis.
function getVariant(status: TPurchaseOrderStatus) {
  if (status === "DECLINED" || status === "CANCELLED") return "error";
  if (status === "PARTLY_RECEIVED") return "primary";
  if (status === "DRAFT" || status === "WAITING_FOR_APPROVAL" || status === "CLOSED") {
    return "outline";
  }
  return "neutral";
}
