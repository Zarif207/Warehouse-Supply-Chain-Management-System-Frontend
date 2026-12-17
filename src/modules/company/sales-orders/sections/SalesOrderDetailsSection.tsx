"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { formatBdt } from "@/lib/formatNumber";
import {
  canCancel,
  getOrderTotal,
  getShortage,
  getSourceLabel,
  isOverCreditLimit,
} from "../sales-order-status";
import type { TSalesOrder, TSalesOrderStatus } from "../sales-orders.types";
import { SalesOrderItemsTable } from "./SalesOrderItemsTable";
import { SalesOrderProgress } from "./SalesOrderProgress";
import { SalesOrderSidebar } from "./SalesOrderSidebar";
import { SalesOrderStatusBadge } from "./SalesOrderStatusBadge";

type TSalesOrderDetailsSectionProps = {
  initialOrder: TSalesOrder;
  companySlug: string;
  // Owner and manager confirm, cancel and assign the delivery.
  canManage: boolean;
  staffNames: string[];
};

export function SalesOrderDetailsSection(props: TSalesOrderDetailsSectionProps) {
  const { initialOrder, companySlug, canManage, staffNames } = props;
  const [order, setOrder] = useState(initialOrder);

  const shortage = getShortage(order);
  const isPending = order.status === "pending";
  const overLimit = isPending && isOverCreditLimit(order);
  const canAssign = canManage && ["confirmed", "picking", "packed"].includes(order.status);
  const showPickList = ["confirmed", "picking"].includes(order.status);

  const addActivity = (current: TSalesOrder, text: string) => [
    { id: `a-${current.activity.length + 1}`, actor: "Demo User", text, at: "Just now" },
    ...current.activity,
  ];

  const handleConfirm = () => {
    // An order that cannot be covered cannot be confirmed; the manager reduces the quantity first.
    if (shortage > 0) return;
    const text = overLimit
      ? "Confirmed the order above the shop's credit limit"
      : "Confirmed the order, stock reserved by expiry date";
    setOrder((current) => ({
      ...current,
      status: "confirmed" as TSalesOrderStatus,
      confirmedBy: "Demo User",
      lines: current.lines.map((line) => ({
        ...line,
        reservedFrom: "Reserved by expiry date",
        pickStatus: "waiting" as const,
      })),
      activity: addActivity(current, text),
    }));
    toast.success("Order confirmed", { description: `${order.number}: stock is now reserved` });
  };

  const handleReduce = () => {
    setOrder((current) => ({
      ...current,
      lines: current.lines.map((line) => ({
        ...line,
        quantity: Math.min(line.quantity, line.available),
      })),
      activity: addActivity(current, "Reduced the quantities to what is available"),
    }));
  };

  const handleCancel = () => {
    setOrder((current) => ({
      ...current,
      status: "cancelled" as TSalesOrderStatus,
      lines: current.lines.map((line) => ({
        ...line,
        reservedFrom: "",
        pickStatus: "none" as const,
      })),
      activity: addActivity(current, "Cancelled the order, the reserved stock was released"),
    }));
    toast.success("Order cancelled", { description: order.number });
  };

  const handleAssign = (name: string) => {
    setOrder((current) => ({
      ...current,
      assignedTo: name,
      activity: name ? addActivity(current, `Assigned the delivery to ${name}`) : current.activity,
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-lg">{order.number}</h1>
            <SalesOrderStatusBadge status={order.status} />
            <span className="text-body-sm text-muted">{order.dueLabel}</span>
          </div>
          <p className="text-body-sm text-muted">
            {order.shopName} · ships from {order.warehouseName} · entered by {order.enteredBy} (
            {getSourceLabel(order)}){order.confirmedBy && ` · confirmed by ${order.confirmedBy}`}
          </p>
          <p className="text-body-sm text-muted">Total {formatBdt(getOrderTotal(order))}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {showPickList && (
            <Button asChild>
              <Link href={`/workspace/${companySlug}/picking`}>Open pick list</Link>
            </Button>
          )}
          {canManage && isPending && (
            <Button onClick={handleConfirm} disabled={shortage > 0}>
              Confirm order
            </Button>
          )}
          {canManage && canCancel(order.status) && (
            <Button variant="secondary" onClick={handleCancel}>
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
            <Button variant="secondary" size="sm" onClick={handleReduce}>
              Reduce to available
            </Button>
          )}
        </div>
      )}
      {overLimit && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          This order takes {order.shopName} above its credit limit of {formatBdt(order.creditLimit)}
          . A manager or the owner can still confirm it.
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
                {order.assignedTo ? `Assigned to ${order.assignedTo}` : "Not assigned yet"}
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <Label htmlFor="so-assign">Assign to staff</Label>
                <Select
                  id="so-assign"
                  value={order.assignedTo}
                  disabled={!canAssign}
                  onChange={(event) => handleAssign(event.target.value)}
                >
                  <option value="">Choose a staff member</option>
                  {staffNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-body-sm text-muted">Shop email</span>
                <span className="text-body-md">{order.shopEmail || "No email saved"}</span>
              </div>
            </div>
            <p className="text-body-sm text-muted">
              When the goods leave, the shop gets a tracking link and a 6-digit delivery code. Staff
              enter the code at the shop.
            </p>
          </section>
        </div>
        <SalesOrderSidebar order={order} />
      </div>
    </div>
  );
}
