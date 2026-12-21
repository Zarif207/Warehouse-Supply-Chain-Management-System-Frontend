import { Badge } from "@/components/ui/badge";
import { transferStatusLabels } from "../transfers-calc";
import type { TTransferStatus } from "../transfers.types";

type TTransferStatusBadgeProps = {
  status: TTransferStatus;
  isSuggested?: boolean;
};

export function TransferStatusBadge(props: TTransferStatusBadgeProps) {
  const { status, isSuggested = false } = props;
  const label = `${transferStatusLabels[status]}${isSuggested ? " · suggested" : ""}`;

  return <Badge variant={getVariant(status)}>{label}</Badge>;
}

// The text always names the status; the colour only adds emphasis.
function getVariant(status: TTransferStatus) {
  if (status === "RECEIVED_WITH_DIFFERENCE" || status === "CANCELLED") return "error";
  if (status === "IN_TRANSIT") return "primary";
  if (status === "DRAFT") return "outline";
  return "neutral";
}
