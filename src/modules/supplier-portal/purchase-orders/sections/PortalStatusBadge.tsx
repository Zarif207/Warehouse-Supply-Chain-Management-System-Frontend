import { Badge } from "@/components/ui/badge";
import { purchaseOrderStatusLabels } from "@/modules/company/purchase-orders/purchase-order-status";
import type { TPurchaseOrderStatus } from "@/modules/company/purchase-orders/purchase-orders.types";

type TPortalStatusBadgeProps = {
  status: TPurchaseOrderStatus;
};

// The supplier sees an approved order as one that needs an answer.
export function PortalStatusBadge(props: TPortalStatusBadgeProps) {
  const { status } = props;
  const label = status === "APPROVED" ? "Needs your answer" : purchaseOrderStatusLabels[status];

  return <Badge variant={getVariant(status)}>{label}</Badge>;
}

function getVariant(status: TPurchaseOrderStatus) {
  if (status === "DECLINED" || status === "CANCELLED") return "error";
  if (status === "APPROVED" || status === "PARTLY_RECEIVED") return "primary";
  if (status === "CLOSED") return "outline";
  return "neutral";
}
