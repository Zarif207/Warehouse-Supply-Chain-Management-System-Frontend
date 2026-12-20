"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { formatBdt } from "@/lib/formatNumber";
import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import {
  canApproveOrder,
  formatLate,
  formatOrderDate,
  getOrderOwed,
  getOrderTotal,
} from "../purchase-order-status";
import type { TPurchaseOrder, TPurchaseOrderStatus } from "../purchase-orders.types";
import { OrderLinesTable } from "./OrderLinesTable";
import { OrderProgress } from "./OrderProgress";
import { OrderSidebar } from "./OrderSidebar";
import { PurchaseOrderStatusBadge } from "./PurchaseOrderStatusBadge";
import { SendBackDialog } from "./SendBackDialog";

type TPurchaseOrderDetailsSectionProps = {
  initialOrder: TPurchaseOrder;
  companySlug: string;
  role: TWorkspaceRole;
  // The most a manager may approve alone.
  managerLimit: number;
};

type TAction = "send" | "approve" | "sendBack" | "cancel" | "close";

export function PurchaseOrderDetailsSection(props: TPurchaseOrderDetailsSectionProps) {
  const { initialOrder, companySlug, role, managerLimit } = props;
  const [order, setOrder] = useState(initialOrder);
  const [isSendBackOpen, setIsSendBackOpen] = useState(false);

  const total = getOrderTotal(order);
  const canApprove = canApproveOrder(role, total, managerLimit);
  const owed = getOrderOwed(order);
  const canReceive = order.status === "accepted" || order.status === "partly_received";

  const move = (status: TPurchaseOrderStatus, text: string, toastTitle: string) => {
    setOrder((current) => ({
      ...current,
      status,
      approvedBy: status === "approved" ? "Demo User" : current.approvedBy,
      activity: [
        { id: `a-${current.activity.length + 1}`, actor: "Demo User", text, at: "Just now" },
        ...current.activity,
      ],
    }));
    toast.success(toastTitle, { description: order.number });
  };

  const handleAction = (action: TAction) => {
    if (action === "send")
      move("waiting_for_approval", "Sent the order for approval", "Sent for approval");
    if (action === "approve") move("approved", "Approved the order", "Order approved");
    if (action === "cancel") move("cancelled", "Cancelled the order", "Order cancelled");
    if (action === "close")
      move("closed", "Closed the order without waiting for the rest", "Order closed");
    if (action === "sendBack") setIsSendBackOpen(true);
  };

  const handleSendBack = (reason: string) => {
    move("draft", `Sent the order back to draft: ${reason}`, "Sent back to draft");
    setIsSendBackOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{order.number}</h1>
            <PurchaseOrderStatusBadge status={order.status} />
          </div>
          <p className="text-body-sm text-muted">
            {order.supplierName} → {order.warehouseName} · created{" "}
            {formatOrderDate(order.createdOn)} by {order.createdBy}
            {order.approvedBy && ` · approved by ${order.approvedBy}`}
          </p>
          <p className="text-body-sm text-muted">
            Total {formatBdt(total)} · expected {formatOrderDate(order.expectedOn)}
            {order.lateDays > 0 && ` (${formatLate(order.lateDays)})`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {canReceive && (
            <Button asChild>
              <Link href={`/workspace/${companySlug}/receiving`}>
                {order.status === "partly_received" ? "Receive the rest" : "Receive goods"}
              </Link>
            </Button>
          )}
          {getActions(order.status, canApprove).map((item) => (
            <Button
              key={item.action}
              variant={item.isPrimary ? "primary" : "secondary"}
              onClick={() => handleAction(item.action)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      {order.status === "waiting_for_approval" && !canApprove && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          This order is {formatBdt(total)}, above the {formatBdt(managerLimit)} limit the owner set
          for managers. The owner must approve it.
        </p>
      )}

      <OrderProgress status={order.status} />

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-6">
          <section className="flex flex-col rounded-md border border-hairline bg-canvas">
            <h2 className="p-6 pb-3 text-title-md">Order lines</h2>
            <OrderLinesTable order={order} />
          </section>
          <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
            <h2 className="text-title-md">Deliveries</h2>
            {order.deliveries.length === 0 ? (
              <p className="text-body-sm text-muted">Nothing has arrived yet.</p>
            ) : (
              <>
                <ul className="flex flex-col gap-3">
                  {order.deliveries.map((delivery) => (
                    <li
                      key={delivery.id}
                      className="flex flex-col gap-1 rounded-md bg-surface-soft p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="flex flex-col">
                        <span className="text-title-sm">
                          {delivery.receiptNumber} · {delivery.receivedAt}
                        </span>
                        <span className="text-body-sm text-muted">
                          Checked by {delivery.checkedBy} · {delivery.arrived} arrived
                          {delivery.damaged > 0 &&
                            ` · ${delivery.damaged} damaged sent to quarantine`}
                        </span>
                      </span>
                      <span className="flex gap-4 text-body-sm tabular-nums">
                        <span>{delivery.good} good</span>
                        <span>{delivery.damaged} damaged</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="text-body-sm text-muted">
                  You owe only for good pieces: {formatBdt(owed)} so far.
                </p>
              </>
            )}
          </section>
        </div>
        <OrderSidebar order={order} />
      </div>

      <SendBackDialog
        open={isSendBackOpen}
        onSend={handleSendBack}
        onClose={() => setIsSendBackOpen(false)}
      />
    </div>
  );
}

type TActionButton = { action: TAction; label: string; isPrimary: boolean };

// What can happen next, from the PRD "Order statuses" table. Cancel is only possible before goods
// arrive; after that the manager closes the order instead.
function getActions(status: TPurchaseOrderStatus, canApprove: boolean): TActionButton[] {
  if (status === "draft") {
    return [
      { action: "send", label: "Send for approval", isPrimary: true },
      { action: "cancel", label: "Cancel order", isPrimary: false },
    ];
  }
  if (status === "waiting_for_approval") {
    return [
      ...(canApprove ? [{ action: "approve" as const, label: "Approve", isPrimary: true }] : []),
      { action: "sendBack", label: "Send back to draft", isPrimary: false },
    ];
  }
  if (status === "approved" || status === "accepted") {
    return [{ action: "cancel", label: "Cancel order", isPrimary: false }];
  }
  if (status === "partly_received") {
    return [{ action: "close", label: "Close order", isPrimary: false }];
  }
  return [];
}
