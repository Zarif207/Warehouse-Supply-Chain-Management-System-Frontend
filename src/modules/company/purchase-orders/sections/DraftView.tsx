"use client";

import { Ellipsis, Pencil, Send, Trash2 } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { formatMoney } from "@/lib/money";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { canApproveOrder } from "../purchase-order-status";
import { Link } from "@/components/navigation/Link";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { StatusPill } from "@/components/status/StatusPill";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { historyOf } from "../order-history";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { OrderFacts, OrderHistory } from "./OrderFacts";
import { OrderLines } from "./OrderLines";
import { OrderDecisionBanner } from "./OrderDecisionModal";

type TDraftViewProps = {
  order: TPurchaseOrderDetail;
  base: string;
  // The new order page asks to send right after saving.
  onSend: () => void;
  onCancel: () => void;
};

export function DraftView(props: TDraftViewProps) {
  const { order, base, onSend, onCancel } = props;
  const { role, membership, userName } = useWorkspaceSession();
  const { canApprovePo, approvalLimitAmount } = membership.permissions;
  const approves = canApproveOrder({
    role,
    canApprovePo,
    approvalLimit: approvalLimitAmount,
    total: order.totalAmount,
  });
  const listHref = `${base}/purchase-orders`;

  return (
    <>
      <PageHeader
        title={order.poNumber}
        crumbs={[{ label: "Purchase orders", href: listHref }]}
        badge={<StatusPill tone="neutral">Draft</StatusPill>}
        actions={
          <>
            <BaseButton asChild variant="secondary">
              <Link href={`${listHref}/new?orderId=${order.id}`}>
                <Pencil aria-hidden="true" />
                Edit
              </Link>
            </BaseButton>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <BaseButton variant="soft" aria-label="More actions">
                  <Ellipsis aria-hidden="true" />
                </BaseButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={onCancel}>
                  <Trash2 className="size-4" aria-hidden="true" />
                  Cancel order
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        }
      />
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 lg:gap-5">
        <div className="flex min-w-0 flex-col gap-4 max-lg:contents lg:col-span-2">
          <OrderDecisionBanner order={order} label="Your draft order" />
          <div className="flex min-w-0 flex-col gap-4 max-lg:order-2">
            <OrderLines order={order} />
            <OrderFacts order={order} base={base} />
          </div>
        </div>
        <div className="flex flex-col gap-4 max-lg:contents">
          <Panel className="flex flex-col gap-4 p-6 max-lg:order-1">
            <h2 className="text-title-md">Ready to send?</h2>
            <div className="flex items-center gap-3">
              <Avatar
                name={approves ? userName : "Owner"}
                className="bg-success-soft text-success"
              />
              <div>
                <p className="font-semibold">{approves ? "You approve it" : "The owner decides"}</p>
                <p className="text-body-sm text-muted">
                  {approvalLimitAmount && canApprovePo && role === "manager"
                    ? `${approves ? "Within" : "Above"} your limit of ${formatMoney(approvalLimitAmount)}`
                    : approves
                      ? "You may approve this order"
                      : "Send it for approval"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Avatar name={order.supplier.name} className="bg-primary-soft text-primary-text" />
              <div>
                <p className="font-semibold">{order.supplier.name}</p>
                <p className="text-body-sm text-muted">
                  {order.supplier.usesPortal === true
                    ? "They see it in their portal"
                    : `Call ${order.supplier.phone ?? order.supplier.name} after approval`}
                </p>
              </div>
            </div>
            <BaseButton className="self-end" onClick={onSend}>
              <Send aria-hidden="true" />
              Send for approval
            </BaseButton>
          </Panel>
          <div className="max-lg:order-3">
            <OrderHistory steps={historyOf(order)} />
          </div>
        </div>
      </div>
    </>
  );
}
