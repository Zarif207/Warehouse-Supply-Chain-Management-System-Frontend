import { Phone } from "lucide-react";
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
  number: number;
  companySlug: string;
  memberId: string;
  isStaff: boolean;
  onSendOut: () => void;
  onAssign: (stop: TStop) => void;
};

// The chosen stop: who, what, how much, and the next step.
export function StopCard(props: TStopCardProps) {
  const { stop, number, companySlug, memberId, isStaff, onSendOut, onAssign } = props;
  const base = `/workspace/${companySlug}`;
  const person = stop.delivery?.assignedTo;
  const isMine = person?.id === memberId;

  return (
    <Panel className="sticky bottom-16 z-10 flex flex-col gap-3 p-4 shadow-float md:bottom-0 md:flex-row md:items-center lg:bottom-4 lg:flex-col lg:items-stretch">
      <div className="flex min-w-0 flex-1 items-center gap-3">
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
      <div className="flex shrink-0 gap-3">
        <ShowIf condition={stop.phone !== null}>
          <Button asChild variant="secondary" size="lg" className="px-5">
            <a href={`tel:${stop.phone}`} aria-label={`Call ${stop.shopName}`}>
              <Phone aria-hidden="true" />
              <span className="hidden sm:inline">Call</span>
            </a>
          </Button>
        </ShowIf>
        {stop.kind === "road" && stop.delivery ? (
          <Button asChild size="lg" className="flex-1">
            <Link href={`${base}/dispatch/${stop.delivery.id}`}>
              {isMine ? "I am there" : "Open the delivery"}
            </Link>
          </Button>
        ) : null}
        {stop.kind === "ready" && isMine ? (
          <BaseButton size="lg" className="flex-1" onClick={onSendOut}>
            Load and leave
          </BaseButton>
        ) : null}
        {stop.kind === "ready" && !isMine && stop.delivery ? (
          <Button asChild size="lg" variant="secondary" className="flex-1">
            <Link href={`${base}/dispatch/${stop.delivery.id}`}>Waits for {person?.name}</Link>
          </Button>
        ) : null}
        {stop.kind === "waiting" && !isStaff ? (
          <BaseButton size="lg" className="flex-1" onClick={() => onAssign(stop)}>
            {stop.delivery ? "Try again" : "Give it to somebody"}
          </BaseButton>
        ) : null}
        {stop.kind === "waiting" && isStaff && stop.delivery ? (
          <Button asChild size="lg" variant="secondary" className="flex-1">
            <Link href={`${base}/dispatch/${stop.delivery.id}`}>Waits for the manager</Link>
          </Button>
        ) : null}
        {stop.kind === "picking" ? (
          <Button asChild size="lg" variant="secondary" className="flex-1">
            <Link href={`${base}/sales-orders/${stop.salesOrderId}`}>Open the order</Link>
          </Button>
        ) : null}
      </div>
    </Panel>
  );
}
