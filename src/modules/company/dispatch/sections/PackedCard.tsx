import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import type { TDelivery } from "../dispatch.types";
import { DeliveryStatusBadge } from "./DeliveryStatusBadge";

type TPackedCardProps = {
  delivery: TDelivery;
  canManage: boolean;
  staffNames: string[];
  onAssign: (id: string, name: string) => void;
  onSendOut: (delivery: TDelivery) => void;
};

export function PackedCard(props: TPackedCardProps) {
  const { delivery, canManage, staffNames, onAssign, onSendOut } = props;
  const selectId = `assign-${delivery.id}`;

  return (
    <article className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md">{delivery.orderNumber}</h2>
        <DeliveryStatusBadge status={delivery.status} />
      </div>
      <div className="flex flex-col text-body-sm">
        <span className="text-title-sm">{delivery.shopName}</span>
        <span className="text-muted">{delivery.address}</span>
        <span className="text-muted">
          {formatCount(delivery.units)} units · {formatBdt(delivery.total)}
        </span>
      </div>
      {delivery.note && (
        <p className="text-body-sm text-error-strong">Last attempt: {delivery.note}</p>
      )}
      <div className="flex flex-col gap-1">
        <Label htmlFor={selectId}>Assign to staff</Label>
        <Select
          id={selectId}
          value={delivery.assignedTo}
          disabled={!canManage}
          onChange={(event) => onAssign(delivery.id, event.target.value)}
        >
          <option value="">Choose a staff member</option>
          {staffNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Select>
      </div>
      {canManage ? (
        <Button disabled={!delivery.assignedTo} onClick={() => onSendOut(delivery)}>
          Send out for delivery
        </Button>
      ) : (
        <p className="text-body-sm text-muted">A manager assigns and sends out the delivery.</p>
      )}
    </article>
  );
}
