"use client";

import { Check, PackageOpen, Truck } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { PackArt } from "@/components/art/PackArt";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";
import { useDeliveryOrder } from "../services/dispatch.service.hooks";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { addMoney, formatMoney } from "@/lib/money";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { countOf } from "@/modules/company/picking/picking-progress";
import type { TDelivery } from "../dispatch.types";
import { useSendOutDelivery } from "../services/dispatch.service.hooks";

type TSendOutModalProps = {
  open: boolean;
  // Packed and given to somebody, not left yet.
  ready: TDelivery[];
  onClose: () => void;
};

export function SendOutModal(props: TSendOutModalProps) {
  const { open, ready, onClose } = props;
  const { membership } = useWorkspaceSession();
  const mine = ready.filter((delivery) => delivery.assignedTo?.id === membership.id);

  return (
    <MultipageModal
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      initialPageId="load"
      fullScreenOnPhone
    >
      <MultipageModal.Page
        id="load"
        size="lg"
        title={mine.length ? "What do you load?" : "Waiting to leave"}
        description={
          mine.length
            ? `${countOf(mine.length, "order")} packed for you.`
            : `${countOf(ready.length, "order")} waiting to leave.`
        }
      >
        <LoadStep ready={ready} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function LoadStep(props: { ready: TDelivery[] }) {
  const { ready } = props;
  const { membership } = useWorkspaceSession();
  const { close, goTo } = useMultipageModalSelector();
  const send = useSendOutDelivery();
  const [skipped, setSkipped] = useState<string[]>([]);
  // The list as it was when "Leave" was pressed, so nothing jumps while the orders go one by one.
  const [leaving, setLeaving] = useState<TDelivery[] | null>(null);
  const list = leaving ?? ready;

  const mine = list.filter((delivery) => delivery.assignedTo?.id === membership.id);
  // Only the person who was given an order can take it out; a manager reads the list.
  const canLeave = mine.length > 0;
  const cards = canLeave ? mine : list;
  const chosen = canLeave ? mine.filter((delivery) => !skipped.includes(delivery.id)) : list;
  const pieces = chosen.reduce((sum, delivery) => sum + delivery.pieces, 0);
  const total = chosen.reduce((sum, delivery) => addMoney(sum, delivery.totalAmount), "0.00");

  const leave = async () => {
    setLeaving(ready);
    // One after the other: each one takes its stock out of the same shelves.
    const failed: string[] = [];
    const sent: TDelivery[] = [];
    const failedCards: TDelivery[] = [];
    for (const delivery of chosen) {
      try {
        await send.mutateAsync(delivery.id);
        sent.push(delivery);
      } catch (error) {
        failedCards.push(delivery);
        failed.push(`${delivery.salesOrder.soNumber} did not leave: ${(error as Error).message}`);
      }
    }
    setLeaving(null);
    if (failed.length === 0) {
      goTo(MODAL_KEYS.success, {
        title: "You are on the way.",
        message: `${countOf(chosen.length, "order")}, ${countOf(pieces, "piece")}.`,
        artwork: <ResultCards deliveries={sent} />,
      });
      return;
    }
    goTo(MODAL_KEYS.error, {
      title: failed.length === chosen.length ? "Nothing left" : "Not all of them left",
      message: failed.join(" "),
      artwork: (
        <div className="w-full space-y-3">
          {sent.length ? (
            <>
              <p className="text-success font-semibold">Left successfully</p>
              <ResultCards deliveries={sent} />
            </>
          ) : null}
          <ResultCards deliveries={failedCards} />
        </div>
      ),
    });
  };

  return (
    <>
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-4 px-8 pt-8">
          <div className="pb-6">
            <p className="font-semibold">
              {countOf(chosen.length, "order")}{" "}
              {canLeave ? "in the van, to collect" : "waiting to leave"}
            </p>
            <p className="text-display-xl">
              {formatMoney(total)} <span className="text-title-sm">for {pieces} pieces</span>
            </p>
          </div>
          <div className="hidden items-end gap-4 sm:flex">
            <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-44" />
            {chosen[0] ? <LoadedGoods salesOrderId={chosen[0].salesOrder.id} /> : null}
          </div>
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body>
        <NoResultFoundWrapper
          data={cards}
          fallback={<EmptyState icon={PackageOpen} title="Nothing is packed for you yet." />}
        >
          <div className="flex flex-col gap-3">
            {cards.map((delivery) => (
              <LoadCard
                key={delivery.id}
                delivery={delivery}
                chosen={!skipped.includes(delivery.id)}
                canLeave={canLeave}
                disabled={leaving !== null}
                onChoose={() =>
                  setSkipped((ids) =>
                    ids.includes(delivery.id)
                      ? ids.filter((id) => id !== delivery.id)
                      : [...ids, delivery.id],
                  )
                }
              />
            ))}
          </div>
        </NoResultFoundWrapper>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close} disabled={leaving !== null}>
          {canLeave ? "Not yet" : "Close"}
        </BaseButton>
        <ShowIf condition={canLeave}>
          <BaseButton
            isLoading={leaving !== null}
            disabled={chosen.length === 0}
            onClick={() => void leave()}
          >
            <Truck aria-hidden="true" />
            {chosen.length === 2
              ? "Leave with both"
              : `Leave with ${countOf(chosen.length, "order")}`}
          </BaseButton>
        </ShowIf>
      </MultipageModal.Footer>
    </>
  );
}

// The goods beside the van, drawn from the first order that goes in it.
function LoadedGoods(props: { salesOrderId: string }) {
  const items = useDeliveryOrder(props.salesOrderId).data?.items ?? [];
  if (items.length === 0) return null;
  const names = Array.from({ length: 3 }, (_, index) => items[index % items.length].product.name);

  return (
    <div aria-hidden="true" className="mb-1 flex gap-1.5 rounded-sm bg-canvas p-2">
      {names.map((name, index) => (
        <div key={index} className={cn("flex rounded-xs px-2 py-2", toneOf(name).ground)}>
          <PackArt kind={packKindOf(name)} className={cn("size-6", toneOf(name).art)} />
          <PackArt kind={packKindOf(name)} className={cn("size-6", toneOf(name).art)} />
        </div>
      ))}
    </div>
  );
}

function Amount(props: { value: string }) {
  return (
    <span className="flex shrink-0 flex-col items-end">
      <span className="text-title-sm font-semibold tabular-nums">{formatMoney(props.value)}</span>
      <span className="text-caption-sm text-muted">to collect</span>
    </span>
  );
}

function LoadCard(props: {
  delivery: TDelivery;
  chosen: boolean;
  canLeave: boolean;
  disabled: boolean;
  onChoose: () => void;
}) {
  const { delivery, chosen, canLeave, disabled, onChoose } = props;
  const detail = useDeliveryOrder(delivery.salesOrder.id);
  const items = detail.data?.items ?? [];
  const body = (
    <>
      <div className="flex items-center gap-3">
        {canLeave ? (
          <span
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-sm",
              chosen ? "bg-primary text-on-primary" : "border border-hairline bg-canvas",
            )}
          >
            {chosen ? <Check className="size-4" /> : null}
          </span>
        ) : null}
        <ShopArt
          awning="text-primary"
          className="w-20"
          goods={items.map((item) => ({ name: item.product.name, category: null }))}
        />
        <div className="flex-1 min-w-0">
          <p className="font-semibold">{delivery.shop.name}</p>
          <p className="text-body-sm text-muted">
            {[
              delivery.salesOrder.soNumber,
              delivery.shop.area,
              countOf(delivery.pieces, "piece"),
              !canLeave ? delivery.assignedTo?.name : null,
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
        <Amount value={delivery.totalAmount} />
      </div>
      <div className="mt-3 border-t border-hairline-soft pt-3 flex flex-wrap justify-between gap-2 text-body-sm">
        <span>
          <span className="text-muted">Deliver to </span>
          {delivery.shop.address ?? delivery.shop.area ?? "No address given"}
        </span>
        {items.length ? (
          <span>
            <span className="text-muted">In it </span>
            {items.map((item) => item.product.name).join(", ")}
          </span>
        ) : null}
      </div>
    </>
  );
  return canLeave ? (
    <button
      type="button"
      role="checkbox"
      aria-checked={chosen}
      disabled={disabled}
      onClick={onChoose}
      className={cn(
        "rounded-md p-4 text-left shadow-card w-full",
        chosen ? "bg-primary-soft" : "bg-canvas",
      )}
    >
      {body}
    </button>
  ) : (
    <div className="rounded-md p-4 shadow-card">{body}</div>
  );
}
function ResultCards(props: { deliveries: TDelivery[] }) {
  return (
    <div className="flex w-full flex-col gap-3">
      {props.deliveries.map((delivery) => (
        <div
          key={delivery.id}
          className="flex items-center gap-3 rounded-md p-4 text-left shadow-card"
        >
          <ShopArt awning="text-primary" className="w-16" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{delivery.shop.name}</p>
            <p className="text-body-sm text-muted">
              {delivery.shop.address ?? delivery.shop.area ?? delivery.salesOrder.soNumber}
            </p>
          </div>
          <Amount value={delivery.totalAmount} />
        </div>
      ))}
    </div>
  );
}
