"use client";

import { PackageOpen, Truck } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { ChoiceCard } from "@/components/form/ChoiceCard";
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
import { VanDrawing } from "./VanDrawing";

type TSendOutModalProps = {
  open: boolean;
  // Packed and given to somebody, not left yet.
  ready: TDelivery[];
  onClose: () => void;
};

export function SendOutModal(props: TSendOutModalProps) {
  const { open, ready, onClose } = props;

  return (
    <MultipageModal
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      initialPageId="load"
      fullScreenOnPhone
    >
      <MultipageModal.Page id="load" size="lg" title="What do you load?">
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
    for (const delivery of chosen) {
      try {
        await send.mutateAsync(delivery.id);
      } catch (error) {
        failed.push(`${delivery.salesOrder.soNumber} did not leave: ${(error as Error).message}`);
      }
    }
    setLeaving(null);
    if (failed.length === 0) {
      goTo(MODAL_KEYS.success, {
        title: "You are on the way.",
        message: `${countOf(chosen.length, "order")}, ${countOf(pieces, "piece")}.`,
      });
      return;
    }
    goTo(MODAL_KEYS.error, {
      title: failed.length === chosen.length ? "Nothing left" : "Not all of them left",
      message: failed.join(" "),
    });
  };

  return (
    <>
      <MultipageModal.Body>
        <NoResultFoundWrapper
          data={cards}
          fallback={<EmptyState icon={PackageOpen} title="Nothing is packed for you yet." />}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="order-2 flex flex-col gap-3 md:order-1">
              <p className="text-body-sm text-muted">
                {canLeave
                  ? `${countOf(cards.length, "order")} packed for you.`
                  : `${countOf(cards.length, "order")} packed and waiting to leave.`}
              </p>
              {cards.map((delivery) =>
                canLeave ? (
                  <ChoiceCard
                    key={delivery.id}
                    type="checkbox"
                    name="load"
                    isChosen={!skipped.includes(delivery.id)}
                    onChoose={(isChosen) =>
                      setSkipped((ids) =>
                        isChosen ? ids.filter((id) => id !== delivery.id) : [...ids, delivery.id],
                      )
                    }
                    title={delivery.shop.name}
                    description={`${delivery.salesOrder.soNumber}${delivery.shop.area ? `, ${delivery.shop.area}` : ""} · ${countOf(delivery.pieces, "piece")}`}
                    end={<Amount value={delivery.totalAmount} />}
                  />
                ) : (
                  <div
                    key={delivery.id}
                    className="flex items-center gap-3 rounded-md border border-hairline p-4"
                  >
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-title-sm font-semibold">{delivery.shop.name}</span>
                      <span className="text-body-sm text-muted">
                        {delivery.salesOrder.soNumber}, {delivery.assignedTo?.name},{" "}
                        {countOf(delivery.pieces, "piece")}
                      </span>
                    </span>
                    <Amount value={delivery.totalAmount} />
                  </div>
                ),
              )}
            </div>
            <div className="order-1 flex flex-col items-center justify-center gap-3 rounded-md bg-surface-soft p-5 text-center md:order-2">
              <VanDrawing boxes={chosen.length * 3} />
              <p role="status" className="text-title-md font-semibold">
                {countOf(chosen.length, "order")} in the van
              </p>
              <p className="text-body-sm text-muted">
                {countOf(pieces, "piece")}, {formatMoney(total)} to collect
              </p>
            </div>
          </div>
        </NoResultFoundWrapper>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="soft" onClick={close}>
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

function Amount(props: { value: string }) {
  return (
    <span className="flex shrink-0 flex-col items-end">
      <span className="text-title-sm font-semibold tabular-nums">{formatMoney(props.value)}</span>
      <span className="text-caption-sm text-muted">to collect</span>
    </span>
  );
}
