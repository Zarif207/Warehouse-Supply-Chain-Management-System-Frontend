"use client";

import { Check, Undo2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { FormError } from "@/components/form/FormField";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { StatusPill } from "@/components/status/StatusPill";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { historyOf } from "../order-history";
import { canApproveOrder } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { useOrderCommand } from "../services/purchase-orders.service.hooks";
import { OrderFacts, OrderHistory } from "./OrderFacts";
import { OrderLines } from "./OrderLines";

type TDecisionViewProps = {
  order: TPurchaseOrderDetail;
  base: string;
};

const quickReasons = ["Too many", "Wrong price", "Other supplier"];

export function DecisionView(props: TDecisionViewProps) {
  const { order, base } = props;
  const router = useRouter();
  const { role, membership } = useWorkspaceSession();
  const command = useOrderCommand(order.id);
  const [choice, setChoice] = useState<"approve" | "send-back" | null>(null);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const { canApprovePo, approvalLimitAmount } = membership.permissions;
  const canDecide = canApproveOrder({
    role,
    canApprovePo,
    approvalLimit: approvalLimitAmount,
    total: order.totalAmount,
  });
  const maker = order.createdBy?.name.split(" ")[0] ?? "the maker";
  const actionLabel =
    choice === "approve"
      ? "Approve"
      : choice === "send-back"
        ? `Send back to ${maker}`
        : "Choose an answer";
  const isReady = choice === "approve" || (choice === "send-back" && reason.trim() !== "");

  const decide = async () => {
    if (!choice || !isReady) return;
    setError("");
    try {
      await command.mutateAsync({
        command: choice,
        reason: choice === "send-back" ? reason.trim() : undefined,
      });
      toast.success(
        choice === "approve"
          ? `${order.poNumber} is approved. ${order.supplier.name} sees it now.`
          : `${order.poNumber} went back to ${maker}.`,
      );
      // The page then names the next order that waits.
      router.replace(`${base}/purchase-orders/${order.id}?decided=1`);
    } catch (failure) {
      const message = isApiError(failure) ? failure.message : "Nothing changed. Try again.";
      // Someone else decided first: the page is read again and may no longer show this panel.
      if (isApiError(failure) && failure.kind === "conflict") toast.error(message);
      setError(message);
    }
  };

  const steps = [
    ...historyOf(order),
    { title: canDecide ? "You decide" : "The owner decides", state: "open" as const },
  ];
  const button = (
    <BaseButton
      className="w-full"
      size="lg"
      onClick={decide}
      disabled={!isReady}
      isLoading={command.isPending}
    >
      <ShowIf condition={choice === "approve"}>
        <Check aria-hidden="true" />
      </ShowIf>
      <ShowIf condition={choice === "send-back"}>
        <Undo2 aria-hidden="true" />
      </ShowIf>
      {actionLabel}
    </BaseButton>
  );

  return (
    <>
      <PageHeader
        title={order.poNumber}
        crumbs={[{ label: "Purchase orders", href: `${base}/purchase-orders` }]}
        badge={<StatusPill tone="waiting">Waiting for approval</StatusPill>}
      />
      <div className="grid items-start gap-5 lg:grid-cols-3">
        {/* On a phone the decision comes first. */}
        <Panel className="flex flex-col gap-4 p-5 sm:p-6 lg:sticky lg:top-24 lg:order-last">
          {canDecide ? (
            <>
              <h2 className="text-title-md">Your decision</h2>
              <ChoiceCard
                type="radio"
                name="decision"
                isChosen={choice === "approve"}
                onChoose={() => setChoice("approve")}
                title="Approve"
                description={`${order.supplier.name} sees the order now`}
              />
              <ChoiceCard
                type="radio"
                name="decision"
                isChosen={choice === "send-back"}
                onChoose={() => setChoice("send-back")}
                title={`Send back to ${maker}`}
                description="It becomes a draft again"
              />
              <SmoothResizeWrapper>
                <ShowIf condition={choice === "send-back"}>
                  <div className="flex flex-col gap-2 p-0.5">
                    <Label htmlFor="send-back-reason" className="font-semibold text-ink">
                      Tell {maker} why
                    </Label>
                    <Textarea
                      id="send-back-reason"
                      value={reason}
                      maxLength={500}
                      onChange={(event) => setReason(event.target.value)}
                    />
                    <div className="flex flex-wrap gap-2">
                      {quickReasons.map((text) => (
                        <button
                          key={text}
                          type="button"
                          aria-pressed={reason === text}
                          onClick={() => setReason(text)}
                          className={cn(
                            "h-10 cursor-pointer rounded-full border px-4 text-caption",
                            reason === text
                              ? "border-ink bg-ink text-canvas"
                              : "border-hairline hover:border-ink",
                          )}
                        >
                          {text}
                        </button>
                      ))}
                    </div>
                  </div>
                </ShowIf>
              </SmoothResizeWrapper>
              <FormError message={error} />
              <div className="hidden lg:block">{button}</div>
            </>
          ) : (
            <>
              <h2 className="text-title-md">The owner decides</h2>
              <p className="text-body-sm text-muted">
                {canApprovePo && approvalLimitAmount
                  ? `This order is above your limit of ${formatMoney(approvalLimitAmount)}.`
                  : "Only the owner approves this order."}
              </p>
            </>
          )}
        </Panel>
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-2">
          <OrderLines order={order} />
          <div className="grid items-start gap-5 md:grid-cols-2">
            <OrderFacts order={order} base={base} />
            <OrderHistory steps={steps} />
          </div>
        </div>
      </div>
      <ShowIf condition={canDecide}>
        <Panel className="sticky bottom-16 z-10 p-3 shadow-float md:bottom-0 lg:hidden">
          {button}
        </Panel>
      </ShowIf>
    </>
  );
}
