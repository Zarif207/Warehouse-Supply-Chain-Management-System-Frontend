"use client";

import { useState } from "react";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { FormError, FormField } from "@/components/form/FormField";
import { LoadFailedLine } from "@/components/form/LoadFailedLine";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/cn";
import { countOf } from "@/modules/company/picking/picking-progress";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { loadOf } from "../dispatch-stops";
import { failureReasonChoices, failureLabel } from "../dispatch-status";
import type { TDelivery, TFailureReason } from "../dispatch.types";
import {
  useDeliveryPeople,
  useFailDelivery,
  useOpenDeliveries,
  useRetryDelivery,
} from "../services/dispatch.service.hooks";
import { ReasonArt } from "./ReasonArt";
import { VanDrawing } from "./VanDrawing";

const LATER = "later";
type TNotDeliveredDrawerProps = {
  delivery: TDelivery | null;
  open: boolean;
  retryOnly?: boolean;
  onClose: () => void;
};
type TReasonDraft = { reason: TFailureReason | null; note: string };
const initialDraft: TReasonDraft = { reason: null, note: "" };

export function NotDeliveredDrawer(props: TNotDeliveredDrawerProps) {
  const { delivery, open, retryOnly = false, onClose } = props;
  const [draft, setDraft] = useState<TReasonDraft>(initialDraft);
  const { role } = useWorkspaceSession();
  const description = delivery
    ? `${delivery.shop.name}, ${delivery.salesOrder.soNumber}, ${countOf(delivery.pieces, "piece")}`
    : undefined;
  return (
    <MultipageModal
      open={open}
      initialPageId={retryOnly ? "retry" : "not-delivered"}
      onOpenChange={(next) => {
        if (!next) {
          setDraft(initialDraft);
          onClose();
        }
      }}
    >
      <MultipageModal.Page
        id="not-delivered"
        size="xl"
        title="Not delivered"
        description={description}
      >
        {delivery ? (
          <ReasonStep
            delivery={delivery}
            draft={draft}
            onDraft={setDraft}
            canRetry={role !== "staff"}
          />
        ) : null}
      </MultipageModal.Page>
      <MultipageModal.Page
        id="retry"
        size="xl"
        title="Not delivered"
        description={description}
        isFinal
      >
        {delivery && role !== "staff" ? (
          <RetryStep delivery={delivery} draft={draft} retryOnly={retryOnly} />
        ) : null}
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function ReasonStep(props: {
  delivery: TDelivery;
  draft: TReasonDraft;
  onDraft: (draft: TReasonDraft) => void;
  canRetry: boolean;
}) {
  const { delivery, draft, onDraft, canRetry } = props;
  const { goTo, setDirty, requestClose, close } = useMultipageModalSelector();
  const { activeCompany } = useWorkspaceSession();
  const fail = useFailDelivery();
  const [missing, setMissing] = useState(false);
  const save = async () => {
    if (!draft.reason) {
      setMissing(true);
      return;
    }
    if (canRetry) {
      goTo("retry");
      return;
    }
    try {
      await fail.mutateAsync({
        deliveryId: delivery.id,
        reason: draft.reason,
        note: draft.note.trim() || undefined,
      });
      setDirty(false);
      goTo(MODAL_KEYS.success, {
        title: "The reason is saved.",
        message: "A manager will decide what happens next.",
        artwork: <FailureCard delivery={delivery} reason={draft.reason} />,
        actions: (
          <BaseButton asChild onClick={close}>
            <Link href={`/workspace/${activeCompany.slug}/dispatch`}>Back to deliveries</Link>
          </BaseButton>
        ),
      });
    } catch {}
  };
  return (
    <>
      <MultipageModal.Body>
        <h2 className="text-title-md">Why did it not go through?</h2>
        <div
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          role="group"
          aria-label="Reason"
        >
          {failureReasonChoices.map((choice) => (
            <button
              key={choice.value}
              type="button"
              disabled={fail.isPending}
              aria-pressed={draft.reason === choice.value}
              onClick={() => {
                onDraft({ ...draft, reason: choice.value });
                setMissing(false);
                setDirty(true);
              }}
              className={cn(
                "flex min-h-36 flex-col items-center justify-center gap-4 rounded-md p-4 text-center shadow-card",
                draft.reason === choice.value
                  ? "bg-primary-soft text-primary-text"
                  : "bg-canvas hover:bg-surface-soft",
              )}
            >
              <span className="flex h-16 items-center justify-center">
                <ReasonArt reason={choice.value} />
              </span>
              <span className="text-body-sm font-semibold">{choice.label}</span>
            </button>
          ))}
        </div>
        <FormField label="Note for the manager" isOptional>
          {(field) => (
            <Textarea
              {...field}
              rows={2}
              placeholder="Example: the shutter was down"
              value={draft.note}
              maxLength={1000}
              disabled={fail.isPending}
              onChange={(event) => {
                onDraft({ ...draft, note: event.target.value });
                setDirty(true);
              }}
            />
          )}
        </FormField>
        <FormError message={missing ? "Choose a reason" : (fail.error?.message ?? "")} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" disabled={fail.isPending} onClick={requestClose}>
          Cancel
        </BaseButton>
        <BaseButton isLoading={fail.isPending} onClick={() => void save()}>
          {canRetry ? "Next" : "Save the reason"}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}

function RetryStep(props: { delivery: TDelivery; draft: TReasonDraft; retryOnly: boolean }) {
  const { delivery, draft, retryOnly } = props;
  const { role, activeCompany } = useWorkspaceSession();
  const { goTo, goBack, requestClose, setDirty, close } = useMultipageModalSelector();
  const fail = useFailDelivery();
  const retry = useRetryDelivery();
  const people = useDeliveryPeople(role !== "staff");
  const deliveries = useOpenDeliveries(role !== "staff");
  const current = delivery.assignedTo;
  const [who, setWho] = useState(current?.id ?? LATER);
  const [saved, setSaved] = useState(retryOnly);
  const [busy, setBusy] = useState(false);
  const choices = [
    ...(current ? [{ id: current.id, name: current.name, fact: "Keeps the goods" }] : []),
    ...(people.data ?? [])
      .filter(
        (person) =>
          person.id !== current?.id &&
          person.warehouses.some((item) => item.id === delivery.warehouse.id),
      )
      .map((person) => ({
        id: person.id,
        name: person.name,
        fact: loadOf(deliveries.data ?? [], person.id).fact,
      })),
    { id: LATER, name: "Decide later", fact: "Waits in Dispatch" },
  ];
  const submit = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (!saved) {
        if (!draft.reason) return;
        await fail.mutateAsync({
          deliveryId: delivery.id,
          reason: draft.reason,
          note: draft.note.trim() || undefined,
        });
        setSaved(true);
        setDirty(false);
      }
      if (who !== LATER) await retry.mutateAsync({ deliveryId: delivery.id, memberId: who });
      setDirty(false);
      const name = choices.find((choice) => choice.id === who)?.name;
      goTo(MODAL_KEYS.success, {
        title: who === LATER ? "The reason is saved." : ` ${name} tries again.`.trim(),
        message:
          who === LATER
            ? "The order waits in Dispatch."
            : `${delivery.salesOrder.soNumber} for ${delivery.shop.name} is assigned for a new attempt.`,
        artwork:
          who === LATER ? (
            <FailureCard delivery={delivery} reason={draft.reason ?? delivery.failureReason} />
          ) : (
            <VanDrawing boxes={1} labels={[delivery.shop.area ?? delivery.shop.name]} />
          ),
        actions: (
          <BaseButton asChild onClick={close}>
            <Link href={`/workspace/${activeCompany.slug}/dispatch`}>Back to deliveries</Link>
          </BaseButton>
        ),
      });
    } catch {
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <MultipageModal.Body>
        {!retryOnly ? (
          <div className="flex items-center gap-3 text-body-sm">
            <span className="rounded-full bg-primary-soft px-3 py-1 text-primary-text">✓ Why</span>
            <span className="h-px flex-1 bg-primary-soft" />
            <span className="font-semibold text-primary-text">2 What now</span>
          </div>
        ) : (
          <FailureCard delivery={delivery} reason={delivery.failureReason} />
        )}
        <h2 className="text-title-md">What happens with the {delivery.pieces} pieces?</h2>
        <div className="flex items-center gap-4 rounded-md bg-primary-soft p-4">
          <TruckMark first="fill-primary" second="fill-ink" wheel="stroke-ink" className="w-24" />
          <div>
            <p className="font-semibold text-primary-text">Try again</p>
            <p className="text-body-sm text-muted">The goods stay in the van</p>
          </div>
        </div>
        <fieldset disabled={busy} className="grid gap-3 sm:grid-cols-2">
          <legend className="pb-3 font-semibold">Who tries again?</legend>
          {choices.map((choice) => (
            <ChoiceCard
              type="radio"
              name="who"
              key={choice.id}
              isChosen={who === choice.id}
              onChoose={() => {
                setWho(choice.id);
                setDirty(!saved);
              }}
              title={choice.name}
              description={choice.fact}
            />
          ))}
        </fieldset>
        {people.isPending ? <Skeleton className="h-14 rounded-md" /> : null}
        {people.error || deliveries.error ? (
          <LoadFailedLine
            message="The other drivers did not load."
            error={people.error ?? deliveries.error}
            onRetry={() => {
              void people.refetch();
              void deliveries.refetch();
            }}
          />
        ) : null}
        <FormError message={(fail.error ?? retry.error)?.message ?? ""} />
        {saved && retry.error ? (
          <p className="text-body-sm text-muted">
            The reason is saved. Only the new attempt will be retried.
          </p>
        ) : null}
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton
          variant="secondary"
          disabled={busy}
          onClick={!saved && !retryOnly ? goBack : requestClose}
        >
          {!saved && !retryOnly ? "Back" : "Later"}
        </BaseButton>
        <BaseButton isLoading={busy} onClick={() => void submit()}>
          {who === LATER ? "Save for later" : saved ? "Try again" : "Save and try again"}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}
function FailureCard(props: { delivery: TDelivery; reason: string | null }) {
  const { delivery, reason } = props;
  return (
    <div className="flex w-full items-center gap-4 rounded-md p-4 shadow-card text-left">
      <ShopArt awning="text-primary" className="w-20" />
      <div>
        <p className="font-semibold">{delivery.shop.name}</p>
        <p className="text-body-sm text-muted">
          {delivery.salesOrder.soNumber}, {failureLabel(reason)}
        </p>
      </div>
    </div>
  );
}
