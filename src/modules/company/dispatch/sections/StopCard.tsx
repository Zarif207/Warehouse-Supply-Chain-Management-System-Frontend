import { Phone } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { ShopArt } from "@/components/art/ShopArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeliveryOrder } from "../services/dispatch.service.hooks";
import { stopLabel } from "../dispatch-stops";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { countOf } from "@/modules/company/picking/picking-progress";
import type { TStop } from "../dispatch-stops";
import { StopNumber } from "./StopRows";

type TStopCardProps = {
  stop: TStop;
  compact?: boolean;
  number: number;
  companySlug: string;
  memberId: string;
  isStaff: boolean;
  onSendOut: () => void;
  onAssign: (stop: TStop) => void;
};

// The chosen stop: who, what, how much, and the next step.
export function StopCard(props: TStopCardProps) {
  const { stop, number, companySlug, memberId, isStaff, onSendOut, onAssign, compact } = props;
  const base = `/workspace/${companySlug}`;
  const person = stop.delivery?.assignedTo;
  const isMine = person?.id === memberId;
  const detail = useDeliveryOrder(stop.salesOrderId);
  const goods = detail.data?.items ?? [];

  return (
    <Panel className={cn("flex flex-col gap-3 p-4", compact ? "shadow-card" : "flex-1")}>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {compact ? (
          <ShopArt
            awning={toneOf(stop.shopName).art}
            goods={goods.map((item) => ({ name: item.product.name, category: null }))}
            className="w-24"
          />
        ) : null}
        <StopNumber stop={stop} number={number} />
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="truncate text-title-md font-semibold">{stop.shopName}</p>
          <p className="text-body-sm text-muted">
            {stop.soNumber}, {stop.address ?? stop.area ?? "no address"},{" "}
            {countOf(stop.pieces, "piece")}
          </p>
        </div>
        <p className="shrink-0 text-title-sm font-semibold tabular-nums">
          {formatMoney(stop.totalAmount)}
        </p>
      </div>
      <div
        className={cn(
          "flex flex-col gap-3 rounded-md bg-surface-soft p-3",
          !compact && "flex-1 justify-center",
        )}
      >
        {!compact ? (
          <ShopArt
            awning={toneOf(stop.shopName).art}
            goods={goods.map((item) => ({ name: item.product.name, category: null }))}
            className="mx-auto w-44"
          />
        ) : null}
        {detail.isPending ? (
          <Skeleton className="h-12 w-full" />
        ) : detail.error ? (
          <p className="text-caption-sm text-muted">Product list could not be loaded.</p>
        ) : (
          goods.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(item.quantityOrdered, 8) }, (_, index) => (
                  <PackArt
                    key={index}
                    kind={packKindOf(item.product.name)}
                    className={cn("size-5", toneOf(item.product.name).art)}
                  />
                ))}
                {item.quantityOrdered > 8 ? (
                  <span className="text-caption-sm text-muted">+{item.quantityOrdered - 8}</span>
                ) : null}
              </div>
              <span className="text-caption-sm text-muted">
                {item.quantityOrdered} {item.product.name}
              </span>
            </div>
          ))
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <p className="mr-auto text-caption-sm font-semibold text-muted">{stopLabel(stop)}</p>
        <ShowIf condition={stop.phone !== null}>
          <Button asChild variant="secondary" size="sm" className="px-5">
            <a href={`tel:${stop.phone}`} aria-label={`Call ${stop.shopName}`}>
              <Phone aria-hidden="true" />
              <span className="hidden sm:inline">Call</span>
            </a>
          </Button>
        </ShowIf>
        {stop.kind === "road" && stop.delivery ? (
          <Button asChild size="sm" className="flex-1">
            <Link href={`${base}/dispatch/${stop.delivery.id}`}>
              {isMine ? "I am there" : "Open the delivery"}
            </Link>
          </Button>
        ) : null}
        {stop.kind === "ready" && isMine ? (
          <BaseButton size="sm" className="flex-1" onClick={onSendOut}>
            Load and leave
          </BaseButton>
        ) : null}
        {stop.kind === "ready" && !isMine && stop.delivery ? (
          <Button asChild size="sm" variant="secondary" className="flex-1">
            <Link href={`${base}/dispatch/${stop.delivery.id}`}>Waits for {person?.name}</Link>
          </Button>
        ) : null}
        {stop.kind === "waiting" && !isStaff ? (
          <BaseButton size="sm" className="flex-1" onClick={() => onAssign(stop)}>
            {stop.delivery ? "Try again" : "Give it to somebody"}
          </BaseButton>
        ) : null}
        {stop.kind === "waiting" && isStaff && stop.delivery ? (
          <Button asChild size="sm" variant="secondary" className="flex-1">
            <Link href={`${base}/dispatch/${stop.delivery.id}`}>Waits for the manager</Link>
          </Button>
        ) : null}
        {stop.kind === "picking" ? (
          <Button asChild size="sm" variant="secondary" className="flex-1">
            <Link href={`${base}/sales-orders/${stop.salesOrderId}`}>Open the order</Link>
          </Button>
        ) : null}
      </div>
    </Panel>
  );
}
