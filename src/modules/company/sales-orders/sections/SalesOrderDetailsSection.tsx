"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import {
  canCancel,
  getPaymentLabel,
  getShortage,
  getSourceLabel,
  isOverCreditLimit,
} from "../sales-order-status";
import type { TSalesOrderDetail } from "../sales-orders.types";
import {
  useAssignDelivery,
  useStaffMembers,
  useSalesOrderCommand,
} from "../services/sales-orders.service.hooks";
import { ReasonDialog } from "@/components/ReasonDialog";
import { SalesOrderItemsTable } from "./SalesOrderItemsTable";
import { SalesOrderProgress } from "./SalesOrderProgress";
import { SalesOrderSidebar } from "./SalesOrderSidebar";
import { SalesOrderStatusBadge } from "./SalesOrderStatusBadge";

type TSalesOrderDetailsSectionProps = {
  order: TSalesOrderDetail;
  companySlug: string;
  // Owner and manager confirm, cancel and assign the delivery.
  canManage: boolean;
};

type TReasonAction = "cancel" | "confirm";

const reasonCopy = {
  cancel: {
    title: "Cancel this order",
    description: "The reserved stock is released. A cancelled order cannot be opened again.",
    confirm: "Cancel order",
  },
  confirm: {
    title: "Confirm above the credit limit",
    description:
      "This order takes the shop above its credit limit. Write why you confirm it anyway; the reason is saved with the order.",
    confirm: "Confirm order",
  },
} as const;

export function SalesOrderDetailsSection(props: TSalesOrderDetailsSectionProps) {
  const { order, companySlug, canManage } = props;
  const [reasonAction, setReasonAction] = useState<TReasonAction | null>(null);
  const command = useSalesOrderCommand(order.id);
  const assign = useAssignDelivery(order.id);
  const staffQuery = useStaffMembers();

  const shortage = getShortage(order);
  const isPending = order.status === "PENDING";
  const overLimit = isPending && isOverCreditLimit(order);
  const canAssign = canManage && ["CONFIRMED", "PICKING", "PACKED"].includes(order.status);
  const showPickList = ["CONFIRMED", "PICKING"].includes(order.status);
  const delivery = order.delivery;

  const handleError = (error: Error) => {
    if (isApiError(error) && error.code === "CREDIT_LIMIT_REASON_REQUIRED") {
      setReasonAction("confirm");
      return;
    }
    toast.error(error.message);
  };

  const confirm = (creditOverrideReason?: string) =>
    command.mutate(
      { command: "confirm", creditOverrideReason },
      {
        onSuccess: () => {
          toast.success("Order confirmed", {
            description: `${order.soNumber}: stock is now reserved`,
          });
          setReasonAction(null);
        },
        onError: handleError,
      },
    );

  const handleReduce = () =>
    command.mutate(
      {
        command: "reduce",
        lines: order.items.map((line) => ({
          salesOrderItemId: line.id,
          quantityOrdered: Math.min(line.quantityOrdered, line.available),
        })),
      },
      {
        onSuccess: () => toast.success("Reduced to what is available"),
        onError: handleError,
      },
    );

  const handleStartPicking = () =>
    command.mutate(
      { command: "start-picking" },
      {
        onSuccess: () => toast.success("Picking started", { description: order.soNumber }),
        onError: handleError,
      },
    );

  const handleReason = (reason: string) => {
    if (reasonAction === "confirm") {
      confirm(reason);
      return;
    }
    command.mutate(
      { command: "cancel", reason },
      {
        onSuccess: () => {
          toast.success("Order cancelled", { description: order.soNumber });
          setReasonAction(null);
        },
        onError: handleError,
      },
    );
  };

  const handleAssign = (memberId: string) => {
    if (!memberId) return;
    assign.mutate(memberId, {
      onSuccess: () => toast.success("Delivery assigned"),
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{order.soNumber}</h1>
            <SalesOrderStatusBadge status={order.status} />
            <span
              className={
                order.isOverdue ? "text-body-sm text-error-strong" : "text-body-sm text-muted"
              }
            >
              {getPaymentLabel(order)}
            </span>
          </div>
          <p className="text-body-sm text-muted">
            {order.shop.name} · ships from {order.warehouse.name} · entered by{" "}
            {order.enteredBy.name} ({getSourceLabel(order)})
            {order.confirmedBy && ` · confirmed by ${order.confirmedBy.name}`}
          </p>
          <p className="text-body-sm text-muted">
            Total {formatMoney(order.totalAmount)}
            {order.discountAmount !== "0.00" &&
              ` · discount ${formatMoney(order.discountAmount)}${order.discountGivenBy ? ` by ${order.discountGivenBy.name}` : ""}`}
            {order.requestedDeliveryDate &&
              ` · delivery wanted ${formatDate(order.requestedDeliveryDate)}`}
          </p>
          {order.creditOverrideReason && (
            <p className="text-body-sm text-muted">
              Confirmed above the credit limit: {order.creditOverrideReason}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {canManage && order.status === "CONFIRMED" && (
            <Button variant="secondary" onClick={handleStartPicking} disabled={command.isPending}>
              Start picking
            </Button>
          )}
          {showPickList && (
            <Button asChild>
              <Link href={`/workspace/${companySlug}/picking`}>Open pick list</Link>
            </Button>
          )}
          {canManage && isPending && (
            <Button
              onClick={() => (overLimit ? setReasonAction("confirm") : confirm())}
              disabled={shortage > 0 || command.isPending}
            >
              Confirm order
            </Button>
          )}
          {canManage && canCancel(order.status) && (
            <Button variant="secondary" onClick={() => setReasonAction("cancel")}>
              Cancel order
            </Button>
          )}
        </div>
      </div>

      {isPending && shortage > 0 && (
        <div className="flex flex-col gap-3 rounded-md border border-hairline bg-surface-soft p-4 sm:flex-row sm:items-center sm:justify-between">
          <p role="alert" className="text-body-sm text-error-strong">
            {shortage} pieces are not available, so this order cannot be confirmed. Reduce the
            quantities to what is in stock.
          </p>
          {canManage && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleReduce}
              disabled={command.isPending}
            >
              Reduce to available
            </Button>
          )}
        </div>
      )}
      {overLimit && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          This order takes {order.shop.name} above its credit limit of{" "}
          {formatMoney(order.shop.creditLimit)}. A manager or the owner can still confirm it with a
          reason.
        </p>
      )}
      {delivery?.status === "FAILED" && (
        <p
          role="alert"
          className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm text-error-strong"
        >
          The last delivery attempt failed: {delivery.failureReason ?? "no reason saved"}
          {delivery.failureOutcome &&
            ` (${delivery.failureOutcome.toLowerCase().replaceAll("_", " ")})`}
          .
        </p>
      )}

      <SalesOrderProgress status={order.status} />

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-6">
          <section className="flex flex-col rounded-md border border-hairline bg-canvas">
            <div className="flex flex-col gap-1 p-6 pb-3">
              <h2 className="text-title-md">Items and reservations</h2>
              <span className="text-body-sm text-muted">
                Reserved stock can&apos;t be sold to anyone else.
              </span>
            </div>
            <SalesOrderItemsTable order={order} />
          </section>
          <section className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-title-md">Delivery</h2>
              <span className="text-body-sm text-muted">
                {delivery?.assignedTo
                  ? `Assigned to ${delivery.assignedTo.name} · attempt ${delivery.attemptNo}`
                  : "Not assigned yet"}
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <Label htmlFor="so-assign">Assign to staff</Label>
                <Select
                  id="so-assign"
                  value={delivery?.assignedTo?.id ?? ""}
                  disabled={!canAssign || assign.isPending}
                  onChange={(event) => handleAssign(event.target.value)}
                >
                  <option value="">Choose a staff member</option>
                  {(staffQuery.data ?? []).map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-body-sm text-muted">Shop email</span>
                <span className="text-body-md">{order.shop.email || "No email saved"}</span>
              </div>
            </div>
            <p className="text-body-sm text-muted">
              When the goods leave, the shop gets a tracking link and a 6-digit delivery code. Staff
              enter the code at the shop.
            </p>
          </section>
          {order.invoices.length > 0 && (
            <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
              <h2 className="text-title-md">Invoices</h2>
              <ul className="flex flex-col gap-2 text-body-sm">
                {order.invoices.map((invoice) => (
                  <li key={invoice.id}>
                    <Link
                      href={`/workspace/${companySlug}/invoices/${invoice.id}`}
                      className="hover:underline"
                    >
                      {invoice.invoiceNumber} · revision {invoice.revisionNo}
                    </Link>
                    {invoice.isCurrent && <span className="text-muted"> · current</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <SalesOrderSidebar order={order} />
      </div>

      <ReasonDialog
        open={reasonAction !== null}
        title={reasonAction ? reasonCopy[reasonAction].title : ""}
        description={reasonAction ? reasonCopy[reasonAction].description : ""}
        confirmLabel={reasonAction ? reasonCopy[reasonAction].confirm : ""}
        saving={command.isPending}
        onConfirm={handleReason}
        onClose={() => setReasonAction(null)}
      />
    </div>
  );
}
