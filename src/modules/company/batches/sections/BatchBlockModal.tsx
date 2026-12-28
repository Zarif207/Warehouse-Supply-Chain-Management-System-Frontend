"use client";
import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { FormError } from "@/components/form/FormField";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ShelfArt } from "@/modules/company/inventory/sections/StockOverview";
import type { TBatch, TBatchJourney } from "../batches.types";
import { useBlockBatch } from "../services/batches.service.hooks";

type TProps = {
  batch: TBatch;
  locations?: TBatchJourney["locations"];
  base: string;
  onClose: () => void;
};
export function BatchBlockModal(props: TProps) {
  return (
    <MultipageModal open onOpenChange={(open) => !open && props.onClose()} initialPageId="reason">
      <MultipageModal.Page
        id="reason"
        size="lg"
        title={`${props.batch.status === "BLOCKED" ? "Allow" : "Block"} batch ${props.batch.batchNumber}?`}
        description={props.batch.product.name}
      >
        <BlockQuestion {...props} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function BlockQuestion({ batch, locations = [], base }: TProps) {
  const blocked = batch.status === "BLOCKED";
  const { goTo, requestClose } = useMultipageModalSelector();
  const mutation = useBlockBatch(batch.id);
  const reasons = ["Quality problem", "Wrong label or date", "Something else"];
  const [choice, setChoice] = useState(reasons[0]);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const confirm = () => {
    if (!note.trim() && (blocked || choice === "Something else")) {
      setError("Write the reason.");
      return;
    }
    mutation.mutate(
      {
        blocked: !blocked,
        reason: blocked ? note.trim() : [choice, note.trim()].filter(Boolean).join(": "),
      },
      {
        onSuccess: (result) =>
          goTo(MODAL_KEYS.success, {
            title: blocked ? "Batch allowed again" : "Batch blocked",
            message: blocked
              ? `Batch ${batch.batchNumber} is allowed again, subject to expiry.`
              : `Batch ${batch.batchNumber} cannot be picked or sold.`,
            artwork: (
              <div className="flex w-full flex-col gap-3">
                <ShelfArt
                  name={batch.product.name}
                  label={batch.batchNumber}
                  count={batch.stock.onHand}
                />
                {result?.shortOrders.length ? (
                  <div className="rounded-md bg-warning-soft p-3 text-left text-body-sm">
                    <p className="font-semibold">Orders with stock shortfalls</p>
                    {result.shortOrders.map((order) => (
                      <p key={order.id}>
                        <Link className="underline" href={`${base}/sales-orders/${order.id}`}>
                          {order.soNumber}
                        </Link>{" "}
                        · {order.shop.name} ·{" "}
                        {order.lines
                          .map((l) => `${l.quantityShort} short of ${l.product.name}`)
                          .join(", ")}
                      </p>
                    ))}
                  </div>
                ) : null}
              </div>
            ),
          }),
        onError: (e) => setError(e.message),
      },
    );
  };
  return (
    <>
      <MultipageModal.Body>
        <div className="grid gap-4 sm:grid-cols-5">
          <div className="flex flex-col gap-4 rounded-md bg-primary p-4 text-on-primary sm:col-span-2">
            <div>
              <p className="font-semibold">{blocked ? "Allows selling" : "Stops selling"}</p>
              <p className="text-display-xl">{batch.stock.onHand}</p>
              <p className="text-body-sm">pieces on hand</p>
            </div>
            <div className="mt-auto flex flex-col gap-2">
              {locations.length ? (
                locations.map((l) => (
                  <ShelfArt
                    key={l.stockBalanceId}
                    count={l.onHand}
                    name={batch.product.name}
                    label={`${l.warehouse.name}, ${l.shelf.code}`}
                  />
                ))
              ) : (
                <ShelfArt
                  name={batch.product.name}
                  label={batch.batchNumber}
                  count={batch.stock.onHand}
                />
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:col-span-3">
            {!blocked
              ? reasons.map((reason) => (
                  <ChoiceCard
                    key={reason}
                    type="radio"
                    name="block-reason"
                    title={reason}
                    isChosen={choice === reason}
                    onChoose={() => setChoice(reason)}
                  />
                ))
              : null}
            <Label htmlFor="batch-reason">{blocked ? "Why is it safe?" : "What happened?"}</Label>
            <Textarea
              id="batch-reason"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={blocked ? "Safety checks completed" : "Quality alert from the supplier"}
              rows={3}
            />
            {!blocked ? (
              <>
                <p className="flex items-start gap-2 text-body-sm">
                  <TriangleAlert className="size-4 shrink-0 text-warning" />
                  Nobody can pick or sell it in any warehouse.
                </p>
                <p className="flex items-start gap-2 text-body-sm">
                  <TriangleAlert className="size-4 shrink-0 text-warning" />
                  Reserved pieces move to another batch when possible.
                </p>
              </>
            ) : null}
            <FormError message={error} />
          </div>
        </div>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton onClick={confirm} isLoading={mutation.isPending}>
          {blocked ? "Allow it again" : `Block ${batch.stock.onHand} pieces`}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
