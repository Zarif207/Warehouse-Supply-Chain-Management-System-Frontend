"use client";

import { Info, X } from "lucide-react";
import { useState } from "react";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { getOrderOwed, getOrderTotals } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";
import { useOrderCommand } from "../services/purchase-orders.service.hooks";
import { TruckMark } from "@/components/art/TruckMark";
import { OrderCrate } from "./OrderCrate";
import { ProductMark } from "./OrderLines";

type TCloseOrderModalProps = {
  order: TPurchaseOrderDetail;
  isOpen: boolean;
  onClose: () => void;
};

export function CloseOrderModal(props: TCloseOrderModalProps) {
  const { order, isOpen, onClose } = props;
  const { outstanding } = getOrderTotals(order);

  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page
        id="ask"
        title={`Stop waiting for ${formatCount(outstanding)} pieces?`}
        description={`${order.poNumber} from ${order.supplier.name}`}
      >
        <AskPage order={order} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

// Crossed out packs on one product's row; the line under its name carries the real number.
const CROSSES = 6;

function AskPage(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;
  const { close, goTo } = useMultipageModalSelector();
  const command = useOrderCommand(order.id);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const totals = getOrderTotals(order);
  const rows = [
    ["You keep", `${formatCount(totals.good)} pieces`],
    ["You pay", formatMoney(getOrderOwed(order))],
    [
      order.supplier.usesPortal === true ? `${order.supplier.name} sees` : "Order status",
      "The order is closed",
    ],
  ];

  const stop = async () => {
    setError("");
    try {
      await command.mutateAsync({ command: "close", reason: reason.trim() || undefined });
      goTo(MODAL_KEYS.success, {
        title: `${order.poNumber} is closed`,
        message: "The order cannot be opened again.",
      });
    } catch (failure) {
      setError(isApiError(failure) ? failure.message : "Nothing changed. Please try again.");
    }
  };

  return (
    <>
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-3 px-6 py-5">
          <div>
            <p>Will not come</p>
            <p className="text-4xl font-semibold">
              {formatCount(totals.outstanding)}{" "}
              <span className="text-body-md">of {formatCount(totals.ordered)} pieces</span>
            </p>
          </div>
          <div className="flex items-end gap-4">
            <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-24" />
            <OrderCrate
              names={order.items
                .filter((line) => line.quantityOutstanding > 0)
                .map((line) => line.product.name)}
              pieces={totals.outstanding}
            />
          </div>
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        {order.items
          .filter((line) => line.quantityOutstanding > 0)
          .map((line) => (
            <div
              key={line.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-md p-4 shadow-card"
            >
              <div className="min-w-0 flex-1 basis-56">
                <ProductMark
                  name={line.product.name}
                  detail={`${formatCount(line.quantityGood)} of ${formatCount(line.quantityOrdered)} good, ${formatCount(line.quantityDamaged)} broken, ${formatCount(line.quantityOutstanding)} still to come`}
                />
              </div>
              <span aria-hidden="true" className="flex items-center gap-1.5">
                {Array.from({ length: Math.min(line.quantityOutstanding, CROSSES) }, (_, place) => (
                  <span
                    key={place}
                    className="flex size-6 items-center justify-center rounded-xs bg-error-strong text-on-primary"
                  >
                    <X className="size-4" />
                  </span>
                ))}
                {line.quantityOutstanding > CROSSES ? (
                  <span className="text-caption-sm text-muted">
                    +{formatCount(line.quantityOutstanding - CROSSES)}
                  </span>
                ) : null}
              </span>
            </div>
          ))}
        <dl className="grid gap-3 text-body-sm sm:grid-cols-3">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className={cn(
                "flex flex-col gap-2 rounded-md p-4",
                label === "You pay" ? "bg-primary-soft text-primary-text" : "bg-surface-soft",
              )}
            >
              <dt className={cn(label !== "You pay" && "text-muted")}>{label}</dt>
              <dd className="font-semibold text-title-md">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-2">
          <Label htmlFor="close-reason" className="font-semibold text-ink">
            Reason <span className="font-normal text-muted">(optional)</span>
          </Label>
          <Textarea
            placeholder="The rest will not be sent"
            id="close-reason"
            value={reason}
            maxLength={500}
            onChange={(event) => setReason(event.target.value)}
          />
        </div>
        <p className="flex gap-3 text-body-sm text-muted">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            A closed order cannot be opened again.
            <ShowIf condition={totals.damaged > 0}>
              {" "}
              The {formatCount(totals.damaged)} broken pieces stay in quarantine until you send them
              back.
            </ShowIf>
          </span>
        </p>
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Keep waiting
        </BaseButton>
        <BaseButton onClick={stop} isLoading={command.isPending}>
          Close the order
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
