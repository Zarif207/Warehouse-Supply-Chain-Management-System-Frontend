"use client";

import { ChevronRight, Send } from "lucide-react";
import { useState } from "react";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Avatar } from "@/components/Avatar";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { isApiError } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { canApproveOrder } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { useSendOrder } from "../services/purchase-orders.service.hooks";
import { ProductMark } from "./OrderLines";

type TSendOrderModalProps = {
  order: TPurchaseOrderDetail;
  isOpen: boolean;
  onClose: () => void;
};

const linesShown = 3;

export function SendOrderModal(props: TSendOrderModalProps) {
  const { order, isOpen, onClose } = props;

  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page id="ask" title={`Send ${order.poNumber}`}>
        <AskPage order={order} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

// One short question that says who decides (10.3).
function AskPage(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;
  const { close, goTo } = useMultipageModalSelector();
  const { role, membership, userName } = useWorkspaceSession();
  const send = useSendOrder(order.id);
  const [error, setError] = useState("");
  const { canApprovePo, approvalLimitAmount } = membership.permissions;
  const approves = canApproveOrder({
    role,
    canApprovePo,
    approvalLimit: approvalLimitAmount,
    total: order.totalAmount,
  });
  const receiver = approves ? order.supplier.name : "the owner";

  const confirm = async () => {
    setError("");
    try {
      await send.mutateAsync({ approves });
      goTo(MODAL_KEYS.success, {
        title: approves ? `${order.poNumber} approved` : `${order.poNumber} sent for approval`,
        message: approves
          ? order.supplier.usesPortal === true
            ? `${order.supplier.name} sees it in their portal.`
            : `Call ${order.supplier.name}${order.supplier.phone ? ` at ${order.supplier.phone}` : ""} and record their answer.`
          : "The owner decides before it goes to the supplier.",
      });
    } catch (failure) {
      setError(isApiError(failure) ? failure.message : "Nothing was sent. Please try again.");
    }
  };

  const why = approves
    ? role === "owner"
      ? "You approve it now."
      : "It is within your limit, so you can approve it now."
    : canApprovePo && approvalLimitAmount
      ? `The total is above your limit of ${formatMoney(approvalLimitAmount)}, so the owner decides.`
      : "Only the owner approves your orders.";

  return (
    <>
      <MultipageModal.Body className="items-center text-center">
        <div className="flex items-center gap-4">
          <Avatar name={userName} className="size-16 bg-success-soft text-body-md text-success" />
          <ChevronRight className="size-5 text-muted" aria-hidden="true" />
          <Avatar
            name={approves ? order.supplier.name : "Owner"}
            className="size-16 bg-luxe-soft text-body-md text-luxe"
          />
        </div>
        <div>
          <h2 className="text-display-md text-balance">
            Send {order.poNumber} to {receiver}?
          </h2>
          <p className="pt-1 text-body-sm text-muted">{why}</p>
        </div>
        <div className="flex w-full flex-col gap-4 rounded-md bg-surface-soft p-5 text-left">
          {order.items.slice(0, linesShown).map((line) => (
            <ProductMark
              key={line.id}
              name={line.product.name}
              detail={`${formatCount(line.quantityOrdered)} × ${formatMoney(line.unitBuyingPrice)}`}
            />
          ))}
          <ShowIf condition={order.items.length > linesShown}>
            <p className="text-body-sm text-muted">
              and {order.items.length - linesShown} more products
            </p>
          </ShowIf>
          <p className="flex items-baseline justify-between border-t border-hairline pt-4">
            <span className="text-body-sm text-muted">Total</span>
            <span className="text-display-xl tabular-nums">{formatMoney(order.totalAmount)}</span>
          </p>
        </div>
        <ShowIf condition={approves && order.supplier.usesPortal !== true}>
          <p className="text-body-sm text-muted">
            After this, call {order.supplier.name}
            {order.supplier.phone ? ` at ${order.supplier.phone}` : ""} and record their answer.
          </p>
        </ShowIf>
        <ShowIf condition={!approves}>
          <p className="text-body-sm text-muted">
            You cannot change it while it waits. The owner can send it back.
          </p>
        </ShowIf>
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Not yet
        </BaseButton>
        <BaseButton
          onClick={confirm}
          isLoading={send.isPending}
          disabled={order.status !== "DRAFT"}
        >
          <Send aria-hidden="true" />
          {approves ? "Approve and send" : "Send to the owner"}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
