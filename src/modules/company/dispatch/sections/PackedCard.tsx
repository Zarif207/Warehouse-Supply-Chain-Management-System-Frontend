import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { useStaffMembers } from "@/modules/company/sales-orders/services/sales-orders.service.hooks";
import type { TDelivery } from "../dispatch.types";
import { useDispatchDelivery, useRetryDelivery } from "../services/dispatch.service.hooks";
import { DeliveryStatusBadge } from "./DeliveryStatusBadge";

type TPackedCardProps = {
  delivery: TDelivery;
  canManage: boolean;
};

export function PackedCard(props: TPackedCardProps) {
  const { delivery, canManage } = props;
  const dispatch = useDispatchDelivery();
  const retry = useRetryDelivery(delivery.id);
  const staffQuery = useStaffMembers();
  const isRetry = delivery.status === "FAILED";
  // The goods must be packed before they can leave; an assigned order still being picked waits.
  const isPacked = delivery.orderStatus === "PACKED";
  const selectId = `assign-${delivery.id}`;

  const handleSendOut = () =>
    dispatch.mutate(delivery.id, {
      onSuccess: () =>
        toast.success(`${delivery.salesOrder.soNumber} is out for delivery`, {
          description: delivery.shop.email
            ? `A tracking link and a 6-digit code were emailed to ${delivery.shop.email}.`
            : "The shop has no email. Use “Show code again” to read the code to the shop.",
        }),
      onError: (error) => toast.error(error.message),
    });

  const handleRetry = (memberId: string) => {
    if (!memberId) return;
    retry.mutate(memberId, {
      onSuccess: () => toast.success("A new delivery attempt was created"),
      onError: (error) => toast.error(error.message),
    });
  };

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
          {formatCount(delivery.pieces)} pieces · {formatMoney(delivery.totalAmount)} · attempt{" "}
          {delivery.attemptNo}
        </span>
      </div>
      {delivery.failureReason && (
        <p className="text-body-sm text-error-strong">Last attempt: {delivery.failureReason}</p>
      )}
      {isRetry ? (
        canManage ? (
          <div className="flex flex-col gap-1">
            <Label htmlFor={selectId}>Try again with</Label>
            <Select
              id={selectId}
              value=""
              disabled={retry.isPending}
              onChange={(event) => handleRetry(event.target.value)}
            >
              <option value="">Choose a staff member</option>
              {(staffQuery.data ?? []).map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </Select>
          </div>
        ) : (
          <p className="text-body-sm text-muted">A manager sets up the next attempt.</p>
        )
      ) : (
        <>
          <p className="text-body-sm text-muted">
            {delivery.assignedTo
              ? `Delivery by ${delivery.assignedTo.name}`
              : "Not assigned. Assign a staff member on the sales order page."}
          </p>
          {canManage ? (
            <Button
              disabled={!delivery.assignedTo || !isPacked || dispatch.isPending}
              onClick={handleSendOut}
            >
              {isPacked ? "Send out for delivery" : "Waiting for packing"}
            </Button>
          ) : (
            <p className="text-body-sm text-muted">A manager sends out the delivery.</p>
          )}
        </>
      )}
    </article>
  );
}
