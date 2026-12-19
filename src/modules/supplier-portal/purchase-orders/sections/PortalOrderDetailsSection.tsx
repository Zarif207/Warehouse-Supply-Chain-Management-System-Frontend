"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt } from "@/lib/formatNumber";
import {
  formatOrderDate,
  getOrderTotal,
} from "@/modules/company/purchase-orders/purchase-order-status";
import { canChangeDate, needsAnswer } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { DeclineOrderDialog } from "./DeclineOrderDialog";
import { DeliveryDateDialog } from "./DeliveryDateDialog";
import { PortalStatusBadge } from "./PortalStatusBadge";

type TPortalOrderDetailsSectionProps = {
  initialOrder: TPortalOrder;
  today: string;
  userName: string;
};

type TDialog = "accept" | "change" | "decline" | null;

export function PortalOrderDetailsSection(props: TPortalOrderDetailsSectionProps) {
  const { initialOrder, today, userName } = props;
  const [order, setOrder] = useState(initialOrder);
  const [dialog, setDialog] = useState<TDialog>(null);

  const addActivity = (text: string) => [
    { id: `a-${order.activity.length + 1}`, actor: userName, text, at: "Just now" },
    ...order.activity,
  ];

  const handleAccept = (date: string) => {
    setOrder({
      ...order,
      status: "accepted",
      expectedOn: date,
      activity: addActivity(`Accepted in the portal, delivery ${formatOrderDate(date)}`),
    });
    setDialog(null);
    toast.success("Order accepted", { description: `${order.number} · the manager is told` });
  };

  const handleChangeDate = (date: string) => {
    setOrder({
      ...order,
      expectedOn: date,
      lateDays: 0,
      activity: addActivity(`Changed the delivery date to ${formatOrderDate(date)}`),
    });
    setDialog(null);
    toast.success("Delivery date changed", {
      description: `${order.number} · the manager is told`,
    });
  };

  const handleDecline = (reason: string) => {
    setOrder({
      ...order,
      status: "declined",
      activity: addActivity(`Declined in the portal: ${reason}`),
    });
    setDialog(null);
    toast.success("Order declined", { description: order.number });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{order.number}</h1>
            <PortalStatusBadge status={order.status} />
          </div>
          <p className="text-body-sm text-muted">
            From {order.companyName} · deliver to {order.warehouseName}
          </p>
          <p className="text-body-sm text-muted">
            Total {formatBdt(getOrderTotal(order))} · expected {formatOrderDate(order.expectedOn)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {needsAnswer(order) && (
            <>
              <Button onClick={() => setDialog("accept")}>Accept</Button>
              <Button variant="secondary" onClick={() => setDialog("decline")}>
                Decline
              </Button>
            </>
          )}
          {canChangeDate(order) && (
            <Button variant="secondary" onClick={() => setDialog("change")}>
              Change delivery date
            </Button>
          )}
        </div>
      </div>

      {needsAnswer(order) && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          {order.companyName} approved this order and waits for your answer. Accept it with a
          delivery date, or decline it with a reason.
        </p>
      )}

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <section className="flex min-w-0 flex-col rounded-md border border-hairline bg-canvas">
          <h2 className="p-6 pb-3 text-title-md">Order lines</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead className="text-right">Ordered</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Good</TableHead>
                <TableHead className="text-right">Damaged</TableHead>
                <TableHead className="text-right">Missing</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.lines.map((line) => (
                <TableRow key={line.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-title-sm">{line.productName}</span>
                      <span className="text-body-sm text-muted">{line.sku}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{line.ordered}</TableCell>
                  <TableCell className="text-right tabular-nums whitespace-nowrap">
                    {formatBdt(line.unitCost)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{line.good}</TableCell>
                  <TableCell className="text-right tabular-nums">{line.damaged}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {line.received > 0 ? line.ordered - line.received : 0}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <section className="flex min-w-0 flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
          <h2 className="text-title-md">Activity</h2>
          <ul className="flex flex-col gap-3">
            {order.activity.map((item) => (
              <li key={item.id} className="flex flex-col text-body-sm">
                <span>{item.text}</span>
                <span className="text-muted">
                  {item.actor} · {item.at}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <DeliveryDateDialog
        key={dialog === "change" ? "change" : "accept"}
        open={dialog === "accept" || dialog === "change"}
        mode={dialog === "change" ? "change" : "accept"}
        orderNumber={order.number}
        currentDate={order.expectedOn}
        today={today}
        onSave={dialog === "change" ? handleChangeDate : handleAccept}
        onClose={() => setDialog(null)}
      />
      <DeclineOrderDialog
        open={dialog === "decline"}
        orderNumber={order.number}
        onDecline={handleDecline}
        onClose={() => setDialog(null)}
      />
    </div>
  );
}
