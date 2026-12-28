"use client";

import { useState } from "react";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import type { TSalesOrderDetail } from "../sales-orders.types";
import { useSalesOrderCommand } from "../services/sales-orders.service.hooks";

type TCancelOrderModalProps = {
  order: TSalesOrderDetail;
  isOpen: boolean;
  onClose: () => void;
};

export function CancelOrderModal(props: TCancelOrderModalProps) {
  const { order, isOpen, onClose } = props;

  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page id="ask" title={`Cancel ${order.soNumber}?`} size="sm">
        <AskPage order={order} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function AskPage(props: { order: TSalesOrderDetail }) {
  const { order } = props;
  const { close, goTo } = useMultipageModalSelector();
  const command = useSalesOrderCommand(order.id);
  const [reason, setReason] = useState("");
  const [isMissing, setMissing] = useState(false);
  const [error, setError] = useState("");

  const cancel = async () => {
    setError("");
    if (!reason.trim()) return setMissing(true);
    try {
      await command.mutateAsync({ command: "cancel", reason: reason.trim() });
      goTo(MODAL_KEYS.success, {
        title: `${order.soNumber} is cancelled`,
        message: "The cancelled order cannot be opened again.",
      });
    } catch (failure) {
      setError(isApiError(failure) ? failure.message : "Nothing changed. Please try again.");
    }
  };

  return (
    <>
      <MultipageModal.Body>
        <p className="text-body-md text-muted">
          {order.status === "PENDING" ? "" : "The held stock is free again. "}A cancelled order
          cannot be opened again.
        </p>
        <div className="flex flex-col gap-2">
          <Label htmlFor="cancel-reason" className="font-semibold text-ink">
            Why is it cancelled?
          </Label>
          <Textarea
            placeholder="The shop no longer wants it"
            id="cancel-reason"
            value={reason}
            maxLength={500}
            aria-invalid={isMissing || undefined}
            onChange={(event) => {
              setReason(event.target.value);
              setMissing(false);
            }}
          />
          <FieldError>
            {isMissing ? "Write a short reason. It is saved with the order." : ""}
          </FieldError>
        </div>
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Keep the order
        </BaseButton>
        <BaseButton variant="danger" onClick={cancel} isLoading={command.isPending}>
          Cancel order
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
