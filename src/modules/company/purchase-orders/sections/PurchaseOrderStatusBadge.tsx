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
  if (status === "declined" || status === "cancelled") return "error";
  if (status === "partly_received") return "primary";
  if (status === "draft" || status === "waiting_for_approval" || status === "closed") {
    return "outline";
  }
  return "neutral";
}
