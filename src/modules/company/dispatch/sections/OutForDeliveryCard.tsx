import { useState } from "react";
import { toast } from "sonner";
import { ErrorState } from "@/components/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { useSalesOrder } from "@/modules/company/sales-orders/services/sales-orders.service.hooks";
import { isLocked } from "../dispatch-status";
import type { TDelivery } from "../dispatch.types";
import { useReissueCode } from "../services/dispatch.service.hooks";
import { CompleteForm } from "./CompleteForm";
import { DeliveryStatusBadge } from "./DeliveryStatusBadge";
import { FailedForm } from "./FailedForm";
import { ReissueCodeDialog } from "./ReissueCodeDialog";

type TOutForDeliveryCardProps = {
  delivery: TDelivery;
  canManage: boolean;
};

export function OutForDeliveryCard(props: TOutForDeliveryCardProps) {
  const { delivery, canManage } = props;
  const [mode, setMode] = useState<"complete" | "failed">("complete");
  const [shownCode, setShownCode] = useState<string | null>(null);
  const orderQuery = useSalesOrder(delivery.salesOrder.id);
  const reissue = useReissueCode(delivery.id);

  const handleReissue = () =>
    reissue.mutate(undefined, {
      onSuccess: (code) => setShownCode(code),
      onError: (error) => toast.error(error.message),
    });

  return (
    <article className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md">{delivery.salesOrder.soNumber}</h2>
        <DeliveryStatusBadge delivery={delivery} />
      </div>
      <div className="flex flex-col text-body-sm">
        <span className="text-title-sm">{delivery.shop.name}</span>
        <span className="text-muted">{delivery.shop.address}</span>
        <span className="text-muted">
          {formatCount(delivery.pieces)} pieces · {formatMoney(delivery.totalAmount)} · delivery by{" "}
          {delivery.assignedTo?.name ?? "a manager"}
        </span>
      </div>
      {canManage && (
        <div className="flex flex-col gap-2 rounded-md border border-hairline bg-surface-soft p-3 text-body-sm">
          <p>
            {delivery.shop.email
              ? `The code was emailed to ${delivery.shop.email}.`
              : "No email saved for this shop. Read the code to the shop by phone."}
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="w-fit"
            disabled={reissue.isPending}
            onClick={handleReissue}
          >
            Show code again
          </Button>
        </div>
      )}
      {orderQuery.isPending && <Skeleton className="h-40 w-full" aria-busy="true" />}
      {orderQuery.isError && (
        <ErrorState message={orderQuery.error.message} onRetry={() => orderQuery.refetch()} />
      )}
      {orderQuery.data &&
        (mode === "complete" ? (
          <CompleteForm
            delivery={delivery}
            items={orderQuery.data.items}
            canManage={canManage}
            locked={isLocked(delivery)}
            onFailed={() => setMode("failed")}
          />
        ) : (
          <FailedForm delivery={delivery} onBack={() => setMode("complete")} />
        ))}
      <ReissueCodeDialog code={shownCode} onClose={() => setShownCode(null)} />
    </article>
  );
}
