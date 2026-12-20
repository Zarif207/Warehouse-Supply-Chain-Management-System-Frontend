import { Badge } from "@/components/ui/badge";
import { deliveryStatusLabels } from "../dispatch-status";
import type { TDeliveryStatus } from "../dispatch.types";

type TDeliveryStatusBadgeProps = {
  status: TDeliveryStatus;
};

export function DeliveryStatusBadge(props: TDeliveryStatusBadgeProps) {
  const { status } = props;
  const variant =
    status === "failed" || status === "quarantine"
      ? "error"
      : status === "out"
        ? "primary"
        : "neutral";

  return <Badge variant={variant}>{deliveryStatusLabels[status]}</Badge>;
}
