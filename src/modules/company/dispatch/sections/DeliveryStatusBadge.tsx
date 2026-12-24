import { Badge } from "@/components/ui/badge";
import { deliveryStatusLabels } from "../dispatch-status";
import type { TDelivery } from "../dispatch.types";

type TDeliveryStatusBadgeProps = {
  delivery: TDelivery;
};

export function DeliveryStatusBadge(props: TDeliveryStatusBadgeProps) {
  const { delivery } = props;
  const isQuarantine =
    delivery.status === "FAILED" && delivery.failureOutcome === "RETURNED_TO_QUARANTINE";
  const variant =
    delivery.status === "FAILED" ? "error" : delivery.status === "OUT" ? "primary" : "neutral";

  return (
    <Badge variant={variant}>
      {isQuarantine ? "Back in quarantine" : deliveryStatusLabels[delivery.status]}
    </Badge>
  );
}
