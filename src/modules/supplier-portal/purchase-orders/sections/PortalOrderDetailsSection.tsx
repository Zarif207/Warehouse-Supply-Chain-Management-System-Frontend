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
import { formatMoney } from "@/lib/money";
import {
  canChangeDate,
  formatOrderDate,
  getExpectedDate,
  needsAnswer,
  todayInDhaka,
} from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { useAnswerPortalOrder } from "../../services/portal.service.hooks";
import { DeclineOrderDialog } from "./DeclineOrderDialog";
import { DeliveryDateDialog } from "./DeliveryDateDialog";
import { PortalStatusBadge } from "./PortalStatusBadge";

type TPortalOrderDetailsSectionProps = {
  order: TPortalOrder;
  companyName: string;
};

type TDialog = "accept" | "change" | "decline" | null;

export function PortalOrderDetailsSection(props: TPortalOrderDetailsSectionProps) {
  const { order, companyName } = props;
  const [dialog, setDialog] = useState<TDialog>(null);
  const answer = useAnswerPortalOrder(order.id);

  const send = (body: Parameters<typeof answer.mutate>[0], title: string, description: string) =>
    answer.mutate(body, {
      onSuccess: () => {
        setDialog(null);
        toast.success(title, { description });
      },
      onError: (error) => toast.error(error.message),
    });

  const expected = getExpectedDate(order);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{order.poNumber}</h1>
            <PortalStatusBadge status={order.status} />
          </div>
          <p className="text-body-sm text-muted">
            From {companyName} · deliver to {order.deliverTo.name}
            {order.deliverTo.address ? `, ${order.deliverTo.address}` : ""}
          </p>
          <p className="text-body-sm text-muted">
            Total {formatMoney(order.totalAmount)} ·{" "}
            {order.promisedDeliveryDate ? "promised" : "asked for"} {formatOrderDate(expected)}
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
          {companyName} approved this order and waits for your answer. Accept it with the date you
          will deliver, or decline it with a reason.
        </p>
      )}
      {order.status === "DECLINED" && order.declineReason && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          You declined this order: {order.declineReason}
        </p>
      )}
      {order.notes && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          Note from {companyName}: {order.notes}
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
                <TableHead className="text-right">Still to come</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items.map((line) => (
                <TableRow key={line.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-title-sm">{line.product.name}</span>
                      <span className="text-body-sm text-muted">{line.product.sku}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{line.quantityOrdered}</TableCell>
                  <TableCell className="text-right tabular-nums whitespace-nowrap">
                    {formatMoney(line.unitBuyingPrice)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{line.quantityGood}</TableCell>
                  <TableCell className="text-right tabular-nums">{line.quantityDamaged}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {line.quantityOutstanding}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <section className="flex min-w-0 flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
          <h2 className="text-title-md">Deliveries received</h2>
          {order.receipts.length === 0 ? (
            <p className="text-body-sm text-muted">Nothing has arrived yet.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {order.receipts.map((receipt) => (
                <li key={receipt.grnNumber} className="flex flex-col text-body-sm">
                  <span>
                    {receipt.grnNumber} · {receipt.quantityGood} good, {receipt.quantityDamaged}{" "}
                    damaged
                  </span>
                  <span className="text-muted">{formatOrderDate(receipt.receivedAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <DeliveryDateDialog
        key={dialog === "change" ? "change" : "accept"}
        open={dialog === "accept" || dialog === "change"}
        mode={dialog === "change" ? "change" : "accept"}
        orderNumber={order.poNumber}
        currentDate={expected ?? ""}
        today={todayInDhaka()}
        isSaving={answer.isPending}
        onSave={(date) =>
          dialog === "change"
            ? send(
                { kind: "change-date", promisedDeliveryDate: date },
                "Delivery date changed",
                `${order.poNumber} · the manager is told`,
              )
            : send(
                { kind: "accept", promisedDeliveryDate: date },
                "Order accepted",
                `${order.poNumber} · the manager is told`,
              )
        }
        onClose={() => setDialog(null)}
      />
      <DeclineOrderDialog
        open={dialog === "decline"}
        orderNumber={order.poNumber}
        isSaving={answer.isPending}
        onDecline={(reason) => send({ kind: "decline", reason }, "Order declined", order.poNumber)}
        onClose={() => setDialog(null)}
      />
    </div>
  );
}
