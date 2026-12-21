import { Badge } from "@/components/ui/badge";
import { getBatchLabel, getBatchVariant } from "./batch-status";
import type { TBatch } from "./batches.types";

type TBatchStatusBadgeProps = {
  batch: Pick<TBatch, "status" | "isExpired" | "isExpiringSoon">;
};

export function BatchStatusBadge(props: TBatchStatusBadgeProps) {
  const { batch } = props;
  return <Badge variant={getBatchVariant(batch)}>{getBatchLabel(batch)}</Badge>;
}
