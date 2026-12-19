import { Badge } from "@/components/ui/badge";
import { purchaseOrderStatusLabels } from "@/modules/company/purchase-orders/purchase-order-status";
import type { TPurchaseOrderStatus } from "@/modules/company/purchase-orders/purchase-orders.types";

type TPortalStatusBadgeProps = {
  status: TPurchaseOrderStatus;
};

// The supplier sees an approved order as one that needs an answer.
export function PortalStatusBadge(props: TPortalStatusBadgeProps) {
  const { status } = props;
  const label = status === "approved" ? "Needs your answer" : purchaseOrderStatusLabels[status];

  return <Badge variant={getVariant(status)}>{label}</Badge>;
}

function getVariant(status: TPurchaseOrderStatus) {
  if (status === "declined" || status === "cancelled") return "error";
  if (status === "approved" || status === "partly_received") return "primary";
  if (status === "closed") return "outline";
  return "neutral";
}
