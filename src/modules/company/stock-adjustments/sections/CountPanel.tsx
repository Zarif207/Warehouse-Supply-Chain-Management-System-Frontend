import { toast } from "sonner";
import { ErrorState } from "@/components/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { useStockCount } from "../services/stock-counts.service.hooks";
import { CountSheet } from "./CountSheet";

type TCountPanelProps = {
  countId: string;
  canManage: boolean;
};

// Reads the selected count with every line. Staff get the blind projection from the server.
export function CountPanel(props: TCountPanelProps) {
  const { countId, canManage } = props;
  const countQuery = useStockCount(countId);

  if (countQuery.isPending) return <Skeleton className="h-96 w-full" aria-busy="true" />;
  if (countQuery.isError) {
    return <ErrorState message={countQuery.error.message} onRetry={() => countQuery.refetch()} />;
  }

  return (
    <CountSheet
      // A saved count comes back with new line states, so the inputs start again from them.
      key={`${countQuery.data.id}-${countQuery.data.updatedAt}`}
      count={countQuery.data}
      canManage={canManage}
      onError={(message) => toast.error(message)}
    />
  );
}
