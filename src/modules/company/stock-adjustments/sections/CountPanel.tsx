import { useState, type ReactNode } from "react";
import { CountReview, CountReviewModal, type TReviewRequest } from "./CountReview";
import { toast } from "sonner";
import { ErrorState } from "@/components/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { useStockCount } from "../services/stock-counts.service.hooks";
import { CountSheet } from "./CountSheet";

type TCountPanelProps = {
  countId: string;
  canManage: boolean;
  // The counts being done now.
  children: ReactNode;
};

// Reads the selected count with every line. Staff get the blind projection from the server.
export function CountPanel(props: TCountPanelProps) {
  const { countId, canManage, children } = props;
  const countQuery = useStockCount(countId);
  const [review, setReview] = useState<TReviewRequest>();

  const beside = (main: ReactNode) => (
    <div className="grid items-start gap-4 xl:grid-cols-4">
      <div className="min-w-0 xl:col-span-3">{main}</div>
      {children}
    </div>
  );

  if (countQuery.isPending) return beside(<Skeleton className="h-96 w-full" aria-busy="true" />);
  if (countQuery.isError) {
    return beside(
      <ErrorState message={countQuery.error.message} onRetry={() => countQuery.refetch()} />,
    );
  }

  const count = countQuery.data;
  const isReview =
    canManage &&
    ["SUBMITTED", "PARTLY_APPROVED"].includes(count.status) &&
    !count.items.some((line) => line.lineStatus === "RECOUNT");
  return (
    <>
      {isReview ? (
        <CountReview count={count} onRequest={setReview}>
          {children}
        </CountReview>
      ) : (
        beside(
          <CountSheet
            // A saved count comes back with new line states, so the inputs start again from them.
            key={`${countQuery.data.id}-${countQuery.data.updatedAt}`}
            count={countQuery.data}
            canManage={canManage}
            onReview={setReview}
            onError={(message) => toast.error(message)}
          />,
        )
      )}
      {review ? <CountReviewModal request={review} onClose={() => setReview(undefined)} /> : null}
    </>
  );
}
