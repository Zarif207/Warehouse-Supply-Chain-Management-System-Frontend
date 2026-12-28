"use client";

import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { StatusPill } from "@/components/status/StatusPill";
import { formatMoney } from "@/lib/money";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { historyOf } from "../order-history";
import { canApproveOrder } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import {
  OrderDecisionBanner,
  OrderDecisionButtons,
  type TDecisionSelection,
} from "./OrderDecisionModal";
import { OrderFacts, OrderHistory } from "./OrderFacts";
import { OrderLines } from "./OrderLines";

type TDecisionViewProps = {
  order: TPurchaseOrderDetail;
  base: string;
  onDecision: (selection: TDecisionSelection) => void;
};

export function DecisionView(props: TDecisionViewProps) {
  const { order, base, onDecision } = props;
  const { role, membership } = useWorkspaceSession();
  const { canApprovePo, approvalLimitAmount } = membership.permissions;
  const canDecide = canApproveOrder({
    role,
    canApprovePo,
    approvalLimit: approvalLimitAmount,
    total: order.totalAmount,
  });
  const steps = [
    ...historyOf(order),
    { title: canDecide ? "You decide" : "The owner decides", state: "open" as const },
  ];
  return (
    <>
      <PageHeader
        title={order.poNumber}
        crumbs={[
          { label: "Purchase orders", href: `${base}/purchase-orders` },
          { label: order.supplier.name, href: `${base}/suppliers/${order.supplier.id}` },
        ]}
        badge={<StatusPill tone="waiting">Waiting for approval</StatusPill>}
      />
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 max-lg:contents lg:col-span-2">
          <OrderDecisionBanner
            order={order}
            label={`${order.createdBy?.name ?? "The maker"} asks you to buy`}
          />
          <div className="flex min-w-0 flex-col gap-4 max-lg:order-2">
            <OrderLines order={order} />
            <OrderFacts order={order} base={base} />
          </div>
        </div>
        <div className="flex flex-col gap-4 max-lg:contents">
          <Panel className="flex flex-col gap-4 p-6 max-lg:order-1">
            <h2 className="text-title-md">{canDecide ? "Your decision" : "The owner decides"}</h2>
            <p className="text-body-sm text-muted">
              {canDecide
                ? `Approve it, then ${order.supplier.usesPortal === true ? `${order.supplier.name} sees the order` : `you call ${order.supplier.name}`}. Or send it back and it becomes a draft again.`
                : canApprovePo && approvalLimitAmount
                  ? `This order is above your limit of ${formatMoney(approvalLimitAmount)}.`
                  : "Only the owner approves this order."}
            </p>
            <OrderDecisionButtons order={order} onDecision={onDecision} />
          </Panel>
          <div className="max-lg:order-3">
            <OrderHistory steps={steps} />
          </div>
        </div>
      </div>
    </>
  );
}
