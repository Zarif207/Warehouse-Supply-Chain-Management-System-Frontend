"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { TruckMark } from "@/components/art/TruckMark";
import { ErrorState } from "@/components/ErrorState";
import { FilterChips } from "@/components/data-table/FilterChips";
import { FormError } from "@/components/form/FormField";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import { formatDayMonth } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { canApproveOrder } from "../purchase-order-status";
import type { TPurchaseOrderDetail, TPurchaseOrderRow } from "../purchase-orders.types";
import { useOrderCommand, usePurchaseOrder } from "../services/purchase-orders.service.hooks";
import { OrderCrate } from "./OrderCrate";
import { ProductMark } from "./OrderLines";

export type TOrderDecision = "approve" | "send-back";
export type TDecisionSelection = { order: TPurchaseOrderRow; choice: TOrderDecision };

export function OrderDecisionButtons(props: {
  order: TPurchaseOrderRow;
  onDecision: (selection: TDecisionSelection) => void;
}) {
  const { order, onDecision } = props;
  const { role, membership } = useWorkspaceSession();
  const { canApprovePo, approvalLimitAmount } = membership.permissions;
  if (
    order.status !== "WAITING_FOR_APPROVAL" ||
    !canApproveOrder({
      role,
      canApprovePo,
      approvalLimit: approvalLimitAmount,
      total: order.totalAmount,
    })
  )
    return null;
  const maker = order.createdBy?.name.split(" ")[0];
  return (
    <div className="flex flex-wrap justify-end gap-2">
      <BaseButton
        variant="secondary"
        size="sm"
        onClick={() => onDecision({ order, choice: "send-back" })}
      >
        {maker ? `Send back to ${maker}` : "Send back"}
      </BaseButton>
      <BaseButton size="sm" onClick={() => onDecision({ order, choice: "approve" })}>
        Approve {order.poNumber}
      </BaseButton>
    </div>
  );
}

export function OrderDecisionBanner(props: { order: TPurchaseOrderDetail; label: string }) {
  const { order, label } = props;
  return (
    <div className="overflow-hidden rounded-md bg-primary text-on-primary">
      <div className="flex items-end justify-between gap-3 p-5 sm:p-8">
        <div>
          <p className="font-semibold">{label}</p>
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="text-3xl font-semibold sm:text-5xl">
              {formatMoney(order.totalAmount)}
            </span>
            <span>for {formatCount(order.piecesOrdered)} pieces</span>
          </p>
        </div>
        <div className="flex items-end gap-4 max-sm:hidden">
          <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-32" />
          <OrderCrate
            names={order.items.map((line) => line.product.name)}
            pieces={order.piecesOrdered}
          />
        </div>
      </div>
      <div className="road h-4" />
    </div>
  );
}

// Both the page and the list mount this above the refreshed rows.
export function OrderDecisionModal(props: {
  selection: TDecisionSelection;
  base: string;
  onClose: () => void;
}) {
  const { selection, base, onClose } = props;
  const { order, choice } = selection;
  const detail = usePurchaseOrder(order.id);
  const maker = order.createdBy?.name.split(" ")[0] ?? "the maker";
  const approves = choice === "approve";
  return (
    <MultipageModal open onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page
        id="ask"
        size="lg"
        title={approves ? `Approve ${order.poNumber}` : `Send ${order.poNumber} back to ${maker}`}
        description={
          approves
            ? `${order.supplier.name}, asked by ${order.createdBy?.name ?? "the maker"}`
            : "It becomes a draft again. Nothing goes to the supplier."
        }
      >
        {detail.error && !detail.data ? (
          <ErrorState error={detail.error} onRetry={() => detail.refetch()} />
        ) : detail.data ? (
          <DecisionQuestion order={detail.data} choice={choice} base={base} maker={maker} />
        ) : (
          <MultipageModal.Body>
            <Skeleton className="h-40" />
          </MultipageModal.Body>
        )}
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function DecisionQuestion(props: {
  order: TPurchaseOrderDetail;
  choice: TOrderDecision;
  base: string;
  maker: string;
}) {
  const { order, choice, base, maker } = props;
  const { close, goTo } = useMultipageModalSelector();
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const command = useOrderCommand(order.id);
  const approves = choice === "approve";
  const portal = order.supplier.usesPortal === true;
  const next = portal
    ? `${order.supplier.name} sees the order in their portal.`
    : `Call ${order.supplier.name}${order.supplier.phone ? ` at ${order.supplier.phone}` : ""} and record their answer.`;
  const decide = async () => {
    setError("");
    try {
      await command.mutateAsync({ command: choice, reason: approves ? undefined : reason.trim() });
      goTo(MODAL_KEYS.success, {
        title: approves ? `${order.poNumber} approved` : `${order.poNumber} sent back`,
        message: approves ? next : `It is a draft again. ${maker} can change it.`,
        actions: (
          <>
            <BaseButton variant="secondary" onClick={close}>
              Close
            </BaseButton>
            <BaseButton asChild>
              <Link
                onClick={close}
                href={`${base}/purchase-orders/${order.id}${approves && !portal ? "?answer=1" : "?decided=1"}`}
              >
                {approves && !portal ? "Record the supplier’s answer" : "Open order"}
              </Link>
            </BaseButton>
          </>
        ),
      });
    } catch (failure) {
      setError(isApiError(failure) ? failure.message : "Nothing changed. Try again.");
    }
  };
  return (
    <>
      <OrderDecisionBanner
        order={order}
        label={approves ? "You would pay" : "You are sending back"}
      />
      <MultipageModal.Body className="gap-4">
        {approves ? (
          <>
            <Panel className="p-4">
              {order.items.map((line) => (
                <div
                  key={line.id}
                  className="flex items-center justify-between gap-3 border-b border-hairline-soft py-3"
                >
                  <ProductMark name={line.product.name} detail={line.product.sku} />
                  <div className="shrink-0 text-right">
                    <p className="font-semibold">{formatCount(line.quantityOrdered)} pieces</p>
                    <p className="text-caption text-muted">
                      {formatMoney(line.unitBuyingPrice)} each
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap justify-between gap-2 pt-3 text-body-sm">
                <p>
                  Deliver to {order.warehouse.name} ({order.warehouse.code})
                </p>
                <p>
                  {order.requestedDeliveryDate
                    ? `Wanted by ${formatDayMonth(order.requestedDeliveryDate)}`
                    : "No requested date"}
                </p>
              </div>
            </Panel>
            <h3 className="font-semibold">What happens next</h3>
            <Panel className="flex flex-row items-center gap-3 p-4">
              <Avatar name={order.supplier.name} />
              <div>
                <p className="font-semibold">
                  {portal ? order.supplier.name : `You call ${order.supplier.name}`}
                </p>
                <p className="text-body-sm text-muted">{next}</p>
              </div>
            </Panel>
          </>
        ) : (
          <>
            <Label htmlFor="decision-reason">Tell {maker} why</Label>
            <Textarea
              placeholder="Write a short reason"
              id="decision-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              maxLength={500}
              rows={4}
            />
            <FilterChips
              label="Quick reasons"
              chips={["Too many", "Wrong price", "Other supplier"].map((text) => ({
                value: text,
                label: text,
              }))}
              value={reason}
              onChange={setReason}
            />
          </>
        )}
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Cancel
        </BaseButton>
        <BaseButton
          disabled={(!approves && !reason.trim()) || order.status !== "WAITING_FOR_APPROVAL"}
          isLoading={command.isPending}
          onClick={decide}
        >
          {approves ? (
            <>
              <Check aria-hidden="true" />
              Approve {order.poNumber}
            </>
          ) : (
            `Send back to ${maker}`
          )}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
