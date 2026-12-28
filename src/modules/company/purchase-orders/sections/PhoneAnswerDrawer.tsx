"use client";

import { Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Avatar } from "@/components/Avatar";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { Panel } from "@/components/Panel";
import { ProductMark } from "./OrderLines";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Calendar } from "@/components/ui/date-input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import { formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { callHref } from "@/modules/company/suppliers/supplier-labels";
import { useSupplier } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { usePhoneResponse } from "../services/purchase-orders.service.hooks";

type TPhoneAnswerDrawerProps = {
  order: TPurchaseOrderDetail;
  isOpen: boolean;
  onClose: () => void;
};

// The manager calls, asks two things and writes the answer down (10.5).
export function PhoneAnswerDrawer(props: TPhoneAnswerDrawerProps) {
  const { order, isOpen, onClose } = props;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="call">
      <Drawer.Page id="call" title="Call the supplier">
        <CallSheet order={order} />
      </Drawer.Page>
    </Drawer>
  );
}

function CallSheet(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;
  const drawer = useDrawerSelector();
  const supplier = useSupplier(order.supplier.id);
  const respond = usePhoneResponse(order.id);
  const [answer, setAnswer] = useState<"yes" | "no" | "">("");
  const [day, setDay] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const person = supplier.data?.contactPerson ?? order.supplier.name;
  const phone = supplier.data?.phone ?? order.supplier.phone;
  const [first] = order.items;
  const question =
    order.items.length === 1 && first
      ? `Can you deliver ${formatCount(first.quantityOrdered)} ${first.product.name} at ${formatMoney(first.unitBuyingPrice)} each?`
      : `Can you deliver everything on ${order.poNumber}, for ${formatMoney(order.totalAmount)}?`;
  const isReady = answer === "yes" ? day !== "" : answer === "no" && reason.trim() !== "";

  const save = async () => {
    setError("");
    try {
      await respond.mutateAsync(
        answer === "yes"
          ? { accepted: true, promisedDeliveryDate: day }
          : { accepted: false, reason: reason.trim() },
      );
      toast.success(
        answer === "yes"
          ? `${order.supplier.name} promised ${formatWeekday(day)}.`
          : `${order.poNumber} is declined.`,
      );
      drawer.close();
    } catch (failure) {
      const message = isApiError(failure) ? failure.message : "Nothing was saved. Try again.";
      // The supplier answered in the portal a moment ago: the page shows that answer.
      if (isApiError(failure) && failure.kind === "conflict") {
        toast.error(message);
        drawer.close();
        return;
      }
      setError(message);
    }
  };

  return (
    <>
      <Drawer.Body>
        <div className="flex flex-col gap-4 rounded-lg bg-primary p-5 text-on-primary">
          <div className="flex items-center gap-3">
            <Avatar name={person} className="size-12 bg-canvas text-primary-text" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-title-md">{person}</p>
              <p className="truncate text-body-sm">{order.supplier.name}</p>
            </div>
            {phone ? (
              <BaseButton asChild variant="secondary" className="bg-canvas text-primary-text">
                <a href={callHref(phone)}>
                  <Phone aria-hidden="true" />
                  Call
                </a>
              </BaseButton>
            ) : null}
          </div>
          <p className="text-display-xl break-all tabular-nums">{phone ?? "No phone number"}</p>
          <ShowIf condition={!phone && Boolean(order.supplier.email)}>
            <p className="text-body-sm">Write to {order.supplier.email}.</p>
          </ShowIf>
        </div>

        <Panel className="flex flex-col gap-3 p-4">
          <h3 className="font-semibold">{question}</h3>
          {order.items.map((line) => (
            <div key={line.id} className="flex items-center justify-between gap-3">
              <ProductMark
                name={line.product.name}
                label={`${formatCount(line.quantityOrdered)} ${line.product.name}`}
                detail={line.product.sku}
              />
              <span className="shrink-0 text-body-sm text-muted">
                {formatMoney(line.unitBuyingPrice)} each
              </span>
            </div>
          ))}
        </Panel>
        <div className="grid grid-cols-2 gap-3">
          <ChoiceCard
            type="radio"
            name="supplier-answer"
            isChosen={answer === "yes"}
            onChoose={() => setAnswer("yes")}
            title="Yes"
            description="They can deliver"
          />
          <ChoiceCard
            type="radio"
            name="supplier-answer"
            isChosen={answer === "no"}
            onChoose={() => setAnswer("no")}
            title="No"
            description="They cannot"
          />
        </div>
        <SmoothResizeWrapper>
          <ShowIf condition={answer === "yes"}>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <p className="pt-1 text-body-md">On which day?</p>
              </div>
              <div className="mx-auto w-full max-w-sm">
                <Calendar
                  selected={day}
                  min={todayInDhaka()}
                  marked={order.requestedDeliveryDate ?? undefined}
                  onPick={setDay}
                />
              </div>
              <p className="flex items-center justify-between gap-3 rounded-md bg-surface-soft px-5 py-4 text-body-sm">
                <span className="text-muted">They promise</span>
                <strong className="text-right">{day ? formatWeekday(day) : "Pick a day"}</strong>
              </p>
            </div>
          </ShowIf>
          <ShowIf condition={answer === "no"}>
            <div className="flex flex-col gap-2 p-0.5">
              <Label htmlFor="phone-reason" className="font-semibold text-ink">
                Why not?
              </Label>
              <Textarea
                placeholder="Not enough stock this week"
                id="phone-reason"
                rows={4}
                value={reason}
                maxLength={500}
                onChange={(event) => setReason(event.target.value)}
              />
            </div>
          </ShowIf>
        </SmoothResizeWrapper>
        <FormError message={error} />
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton variant="secondary" onClick={drawer.close}>
          No answer
        </BaseButton>
        <BaseButton onClick={save} disabled={!isReady} isLoading={respond.isPending}>
          Save the answer
        </BaseButton>
      </Drawer.Footer>
    </>
  );
}
