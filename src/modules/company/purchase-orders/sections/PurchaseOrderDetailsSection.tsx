"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type { TWorkspaceRole } from "@/modules/company/workspace-shell/workspace-nav";
import {
  canApproveOrder,
  formatLate,
  formatOrderDate,
  getOrderOwed,
} from "../purchase-order-status";
import type {
  TPhoneResponse,
  TPurchaseOrderDetail,
  TPurchaseOrderStatus,
} from "../purchase-orders.types";
import { useOrderCommand, usePhoneResponse } from "../services/purchase-orders.service.hooks";
import { OrderLinesTable } from "./OrderLinesTable";
import { OrderProgress } from "./OrderProgress";
import { OrderReasonDialog } from "./OrderReasonDialog";
import { OrderSidebar } from "./OrderSidebar";
import { PhoneResponseDialog } from "./PhoneResponseDialog";
import { PurchaseOrderStatusBadge } from "./PurchaseOrderStatusBadge";

type TPurchaseOrderDetailsSectionProps = {
  order: TPurchaseOrderDetail;
  companySlug: string;
  role: TWorkspaceRole;
  canApprovePo: boolean;
  // The most this member may approve alone, or null when the owner set no cap.
  approvalLimit: string | null;
};

type TAction = "submit" | "approve" | "send-back" | "cancel" | "close" | "phone";
type TReasonAction = "send-back" | "cancel" | "close";

const reasonCopy: Record<
  TReasonAction,
  { title: string; description: string; confirm: string; done: string }
> = {
  "send-back": {
    title: "Send back to draft",
    description: "The manager sees your reason and can change the order before sending it again.",
    confirm: "Send back",
    done: "Sent back to draft",
  },
  cancel: {
    title: "Cancel this order",
    description:
      "A cancelled order cannot be opened again. Goods that have not arrived are dropped.",
    confirm: "Cancel order",
    done: "Order cancelled",
  },
  close: {
    title: "Close this order",
    description: "The rest of the goods are not expected. Pieces that arrived stay in stock.",
    confirm: "Close order",
    done: "Order closed",
  },
};

export function PurchaseOrderDetailsSection(props: TPurchaseOrderDetailsSectionProps) {
  const { order, companySlug, role, canApprovePo, approvalLimit } = props;
  const [reasonAction, setReasonAction] = useState<TReasonAction | null>(null);
  const [isPhoneOpen, setIsPhoneOpen] = useState(false);
  const command = useOrderCommand(order.id);
  const phone = usePhoneResponse(order.id);

  const canApprove = canApproveOrder({
    role,
    canApprovePo,
    approvalLimit,
    total: order.totalAmount,
  });
  const canReceive = order.status === "ACCEPTED" || order.status === "PARTLY_RECEIVED";
  const answersByPhone = order.supplier.usesPortal === false;

  const handleError = (error: Error) => {
    // The server states the limit again; the message names the amount.
    if (isApiError(error) && error.code === "APPROVAL_LIMIT_EXCEEDED") {
      toast.error("Above your approval limit", { description: error.message });
      return;
    }
    toast.error(error.message);
  };

  const run = (name: "submit" | "approve", done: string) => {
    command.mutate(
      { command: name },
      {
        onSuccess: () => toast.success(done, { description: order.poNumber }),
        onError: handleError,
      },
    );
  };

  const handleAction = (action: TAction) => {
    if (action === "submit") run("submit", "Sent for approval");
    else if (action === "approve") run("approve", "Order approved");
    else if (action === "phone") setIsPhoneOpen(true);
    else setReasonAction(action);
  };

  const handleReason = (reason: string) => {
    if (!reasonAction) return;
    const current = reasonAction;
    command.mutate(
      { command: current, reason },
      {
        onSuccess: () => {
          toast.success(reasonCopy[current].done, { description: order.poNumber });
          setReasonAction(null);
        },
        onError: handleError,
      },
    );
  };

  const handlePhone = (response: TPhoneResponse) => {
    phone.mutate(response, {
      onSuccess: () => {
        toast.success(response.accepted ? "Order accepted" : "Order declined", {
          description: order.poNumber,
        });
        setIsPhoneOpen(false);
      },
      onError: handleError,
    });
  };

  const receipts = order.receipts;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{order.poNumber}</h1>
            <PurchaseOrderStatusBadge status={order.status} />
          </div>
          <p className="text-body-sm text-muted">
            {order.supplier.name} → {order.warehouse.name} · created{" "}
            {formatDate(order.createdAt.slice(0, 10))} by {order.createdBy?.name ?? "System"}
            {order.approvedBy && ` · approved by ${order.approvedBy.name}`}
          </p>
          <p className="text-body-sm text-muted">
            Total {formatMoney(order.totalAmount)}
            {order.requestedDeliveryDate &&
              ` · requested delivery ${formatOrderDate(order.requestedDeliveryDate)}`}
            {order.promisedDeliveryDate &&
              ` · supplier promised ${formatOrderDate(order.promisedDeliveryDate)}`}
            {order.lateDays > 0 && ` (${formatLate(order.lateDays)})`}
          </p>
          {order.declineReason && (
            <p className="text-body-sm text-error-strong">
              Declined: {order.declineReason}
              {order.responseRecordedBy && ` (recorded by ${order.responseRecordedBy.name})`}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {canReceive && (
            <Button asChild>
              <Link href={`/workspace/${companySlug}/receiving`}>
                {order.status === "PARTLY_RECEIVED" ? "Receive the rest" : "Receive goods"}
              </Link>
            </Button>
          )}
          {getActions(order.status, canApprove, answersByPhone).map((item) => (
            <Button
              key={item.action}
              variant={item.isPrimary ? "primary" : "secondary"}
              disabled={command.isPending}
              onClick={() => handleAction(item.action)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      {order.status === "WAITING_FOR_APPROVAL" && !canApprove && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          This order is {formatMoney(order.totalAmount)}
          {approvalLimit !== null &&
            `, above the ${formatMoney(approvalLimit)} limit the owner set for you`}
          {approvalLimit === null && ", and you may not approve orders"}. The owner must approve it.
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
            {receipts.length === 0 ? (
              <p className="text-body-sm text-muted">Nothing has arrived yet.</p>
            ) : (
              <>
                <ul className="flex flex-col gap-3">
                  {receipts.map((receipt) => {
                    const arrived = receipt.items.reduce(
                      (sum, item) => sum + item.quantityArrived,
                      0,
                    );
                    const good = receipt.items.reduce((sum, item) => sum + item.quantityGood, 0);
                    const damaged = receipt.items.reduce(
                      (sum, item) => sum + item.quantityDamaged,
                      0,
                    );
                    return (
                      <li
                        key={receipt.id}
                        className="flex flex-col gap-1 rounded-md bg-surface-soft p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="flex flex-col">
                          <span className="text-title-sm">
                            {receipt.grnNumber} · {formatDate(receipt.receivedAt.slice(0, 10))}
                          </span>
                          <span className="text-body-sm text-muted">
                            Checked by {receipt.receivedBy.name} · {arrived} arrived
                            {damaged > 0 && ` · ${damaged} damaged sent to quarantine`}
                            {receipt.damageNote && ` · ${receipt.damageNote}`}
                          </span>
                        </span>
                        <span className="flex gap-4 text-body-sm tabular-nums">
                          <span>{good} good</span>
                          <span>{damaged} damaged</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="text-body-sm text-muted">
                  You owe only for good pieces: {formatMoney(getOrderOwed(order))} so far.
                </p>
              </>
            )}
          </section>
        </div>
        <OrderSidebar order={order} />
      </div>

      <OrderReasonDialog
        open={reasonAction !== null}
        title={reasonAction ? reasonCopy[reasonAction].title : ""}
        description={reasonAction ? reasonCopy[reasonAction].description : ""}
        confirmLabel={reasonAction ? reasonCopy[reasonAction].confirm : ""}
        saving={command.isPending}
        onConfirm={handleReason}
        onClose={() => setReasonAction(null)}
      />
      <PhoneResponseDialog
        open={isPhoneOpen}
        supplierName={order.supplier.name}
        saving={phone.isPending}
        onSave={handlePhone}
        onClose={() => setIsPhoneOpen(false)}
      />
    </div>
  );
}

type TActionButton = { action: TAction; label: string; isPrimary: boolean };

// What can happen next, from the PRD "Order statuses" table. Cancel is only possible before goods
// arrive; after that the manager closes the order instead.
function getActions(
  status: TPurchaseOrderStatus,
  canApprove: boolean,
  answersByPhone: boolean,
): TActionButton[] {
  if (status === "DRAFT") {
    return [
      { action: "submit", label: "Send for approval", isPrimary: true },
      { action: "cancel", label: "Cancel order", isPrimary: false },
    ];
  }
  if (status === "WAITING_FOR_APPROVAL") {
    return [
      ...(canApprove ? [{ action: "approve" as const, label: "Approve", isPrimary: true }] : []),
      { action: "send-back", label: "Send back to draft", isPrimary: false },
    ];
  }
  if (status === "APPROVED") {
    return [
      ...(answersByPhone
        ? [{ action: "phone" as const, label: "Record phone answer", isPrimary: true }]
        : []),
      { action: "cancel", label: "Cancel order", isPrimary: false },
    ];
  }
  if (status === "ACCEPTED") {
    return [{ action: "cancel", label: "Cancel order", isPrimary: false }];
  }
  if (status === "PARTLY_RECEIVED") {
    return [{ action: "close", label: "Close order", isPrimary: false }];
  }
  return [];
}
