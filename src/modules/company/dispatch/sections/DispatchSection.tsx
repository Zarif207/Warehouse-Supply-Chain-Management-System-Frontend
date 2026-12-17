"use client";

import { Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { cn } from "@/lib/cn";
import { getAcceptedValue, getTrackingLink, makeDeliveryCode } from "../dispatch-status";
import type { TCompleteValues, TDelivery, TDeliveryStatus } from "../dispatch.types";
import { OutForDeliveryCard } from "./OutForDeliveryCard";
import { PackedCard } from "./PackedCard";
import { DeliveryStatusBadge } from "./DeliveryStatusBadge";

type TDispatchSectionProps = {
  initialDeliveries: TDelivery[];
  canManage: boolean;
  staffNames: string[];
};

type TTab = "ready" | "out" | "done";

const tabs: { value: TTab; label: string }[] = [
  { value: "ready", label: "Packed" },
  { value: "out", label: "Out for delivery" },
  { value: "done", label: "Done" },
];

const tabStatuses: Record<TTab, TDeliveryStatus[]> = {
  ready: ["ready", "failed"],
  out: ["out"],
  done: ["delivered", "partly_delivered", "quarantine"],
};

export function DispatchSection(props: TDispatchSectionProps) {
  const { initialDeliveries, canManage, staffNames } = props;
  const [deliveries, setDeliveries] = useState(initialDeliveries);
  const [tab, setTab] = useState<TTab>("ready");

  const update = (id: string, changes: Partial<TDelivery>) =>
    setDeliveries((list) => list.map((item) => (item.id === id ? { ...item, ...changes } : item)));

  const handleAssign = (id: string, name: string) => update(id, { assignedTo: name });

  const handleSendOut = (delivery: TDelivery) => {
    update(delivery.id, { status: "out", deliveryCode: makeDeliveryCode(), wrongCodes: 0 });
    toast.success(`${delivery.orderNumber} is out for delivery`, {
      description: delivery.shopEmail
        ? `A tracking link and a 6-digit code were emailed to ${delivery.shopEmail}.`
        : "The shop has no email. Copy the link and the code and send them by phone message.",
    });
  };

  const handleComplete = (delivery: TDelivery, values: TCompleteValues) => {
    const status: TDeliveryStatus = values.returnedUnits > 0 ? "partly_delivered" : "delivered";
    const owed = Math.max(0, getAcceptedValue(delivery, values.returnedUnits) - values.paid);
    update(delivery.id, {
      status,
      paid: values.paid,
      returnedUnits: values.returnedUnits,
      note: values.reason,
    });
    toast.success(
      status === "delivered"
        ? `${delivery.orderNumber} delivered`
        : `${delivery.orderNumber} partly delivered`,
      {
        description:
          values.returnedUnits > 0
            ? `${values.returnedUnits} returned pieces go to quarantine first. BDT ${owed.toLocaleString("en-US")} is added to the shop's due.`
            : `BDT ${owed.toLocaleString("en-US")} is added to the shop's due.`,
      },
    );
  };

  const handleWrongCode = (id: string) => {
    setDeliveries((list) =>
      list.map((item) => (item.id === id ? { ...item, wrongCodes: item.wrongCodes + 1 } : item)),
    );
  };

  const handleFailed = (delivery: TDelivery, reason: string, backToQuarantine: boolean) => {
    update(delivery.id, {
      status: backToQuarantine ? "quarantine" : "failed",
      note: reason,
      deliveryCode: "",
      wrongCodes: 0,
    });
    toast.warning(`${delivery.orderNumber}: delivery failed`, {
      description: backToQuarantine
        ? "The goods go back to quarantine."
        : "The order is back in the packed list, so you can try again.",
    });
  };

  const visible = deliveries.filter((item) => tabStatuses[tab].includes(item.status));
  const countFor = (value: TTab) =>
    deliveries.filter((item) => tabStatuses[value].includes(item.status)).length;

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Delivery stage" className="flex flex-wrap gap-2">
        {tabs.map((entry) => (
          <button
            key={entry.value}
            type="button"
            role="tab"
            aria-selected={tab === entry.value}
            onClick={() => setTab(entry.value)}
            className={cn(
              "rounded-full border px-4 py-2 text-body-sm whitespace-nowrap",
              tab === entry.value
                ? "border-ink bg-ink text-canvas"
                : "border-hairline bg-canvas text-ink hover:border-ink",
            )}
          >
            {entry.label} · {countFor(entry.value)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-md border border-hairline bg-canvas">
          <EmptyState
            icon={Truck}
            title="Nothing here right now"
            description="Orders appear here as they move through packing and delivery."
          />
        </div>
      ) : (
        <ul className="grid gap-4 lg:grid-cols-2">
          {visible.map((delivery) => (
            <li key={delivery.id}>
              {delivery.status === "ready" || delivery.status === "failed" ? (
                <PackedCard
                  delivery={delivery}
                  canManage={canManage}
                  staffNames={staffNames}
                  onAssign={handleAssign}
                  onSendOut={handleSendOut}
                />
              ) : delivery.status === "out" ? (
                <OutForDeliveryCard
                  delivery={delivery}
                  canManage={canManage}
                  trackingLink={getTrackingLink(delivery)}
                  onComplete={handleComplete}
                  onWrongCode={handleWrongCode}
                  onFailed={handleFailed}
                />
              ) : (
                <DoneCard delivery={delivery} />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

type TDoneCardProps = {
  delivery: TDelivery;
};

function DoneCard(props: TDoneCardProps) {
  const { delivery } = props;

  return (
    <article className="flex flex-col gap-2 rounded-md border border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md">{delivery.orderNumber}</h2>
        <DeliveryStatusBadge status={delivery.status} />
      </div>
      <p className="text-body-sm text-muted">
        {delivery.shopName} · {delivery.address}
      </p>
      <p className="text-body-sm">
        Delivered by {delivery.assignedTo || "a manager"}
        {delivery.paid > 0 && ` · paid BDT ${delivery.paid.toLocaleString("en-US")}`}
        {delivery.returnedUnits > 0 && ` · ${delivery.returnedUnits} pieces returned`}
      </p>
      {delivery.note && <p className="text-body-sm text-muted">{delivery.note}</p>}
    </article>
  );
}
