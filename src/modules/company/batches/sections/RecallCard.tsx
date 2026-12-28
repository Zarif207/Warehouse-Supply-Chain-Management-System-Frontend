"use client";
import { useState } from "react";
import { ShopArt } from "@/components/art/ShopArt";
import { FormError } from "@/components/form/FormField";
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
import { useSendRecall } from "../services/batches.service.hooks";
import type { TBatch, TRecipient } from "../batches.types";

type TProps = { batch: TBatch; recipients: TRecipient[]; onClose: () => void };
export function RecallCard(props: TProps) {
  return (
    <MultipageModal open onOpenChange={(open) => !open && props.onClose()} initialPageId="review">
      <MultipageModal.Page
        id="review"
        title="Recall email"
        description="Check it, then send"
        size="lg"
      >
        <RecallReview {...props} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}
function RecallReview({ batch, recipients }: TProps) {
  const shops = [...new Map(recipients.map((item) => [item.shop.id, item.shop])).values()];
  const emails = shops.filter((shop) => shop.email);
  const kept = recipients.reduce((sum, item) => sum + item.quantityKept, 0);
  const { goTo, requestClose } = useMultipageModalSelector();
  const mutation = useSendRecall(batch.id);
  const [message, setMessage] = useState(
    `Please stop selling ${batch.product.name}, batch ${batch.batchNumber}, and keep it aside. Our staff will collect it and adjust your bill.`,
  );
  const [error, setError] = useState("");
  const send = () => {
    if (!message.trim()) {
      setError("Write the message the shops will read.");
      return;
    }
    mutation.mutate(message.trim(), {
      onSuccess: (result) =>
        goTo(MODAL_KEYS.success, {
          title: "Recall sent",
          message: `${result.emailed.length} ${result.emailed.length === 1 ? "shop" : "shops"} emailed. Goods that come back go to quarantine first.`,
          artwork: (
            <div className="flex w-full flex-col gap-2 rounded-md bg-surface-soft p-4 text-left">
              {result.emailed.map((shop) => (
                <p key={shop.id}>{shop.name} has the email</p>
              ))}
              {result.callByPhone.map((shop) => (
                <p key={shop.id}>
                  {shop.name}:{" "}
                  {shop.phone ? (
                    <a className="underline" href={`tel:${shop.phone}`}>
                      Call {shop.phone}
                    </a>
                  ) : (
                    "No phone saved"
                  )}
                </p>
              ))}
            </div>
          ),
        }),
      onError: (e) => setError(e.message),
    });
  };
  return (
    <>
      <MultipageModal.Body>
        <div className="grid gap-4 sm:grid-cols-5">
          <div className="flex flex-col gap-3 rounded-md bg-primary p-4 text-on-primary sm:col-span-2">
            <p className="font-semibold">To bring back</p>
            <p className="text-display-xl">{kept}</p>
            <p className="text-body-sm">
              pieces from {shops.length} {shops.length === 1 ? "shop" : "shops"}
            </p>
            <ShopArt
              awning="text-primary-soft"
              goods={[{ name: batch.product.name, category: null }]}
              className="mx-auto mt-auto w-32"
            />
            <ShelfArt name={batch.product.name} count={kept} label={batch.batchNumber} />
          </div>
          <div className="flex flex-col gap-3 sm:col-span-3">
            <p className="text-body-sm">
              <span className="text-muted">To: </span>
              {emails.map((shop) => `${shop.name}, ${shop.email}`).join("; ") ||
                "No email addresses"}
            </p>
            {shops
              .filter((shop) => !shop.email)
              .map((shop) => (
                <p key={shop.id} className="text-body-sm">
                  {shop.name}:{" "}
                  {shop.phone ? (
                    <a className="underline" href={`tel:${shop.phone}`}>
                      Call {shop.phone}
                    </a>
                  ) : (
                    "No phone saved"
                  )}
                </p>
              ))}
            <Label htmlFor="recall-message">Message</Label>
            <Textarea
              placeholder="Tell the shops what to do with this batch"
              id="recall-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <p className="text-caption-sm text-muted">
              Goods that come back go to quarantine first.
            </p>
            <FormError message={error} />
          </div>
        </div>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={requestClose} disabled={mutation.isPending}>
          Cancel
        </BaseButton>
        <BaseButton
          onClick={send}
          isLoading={mutation.isPending}
          disabled={batch.status !== "BLOCKED" || !emails.length}
        >
          Send recall to {emails.length} {emails.length === 1 ? "shop" : "shops"}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
