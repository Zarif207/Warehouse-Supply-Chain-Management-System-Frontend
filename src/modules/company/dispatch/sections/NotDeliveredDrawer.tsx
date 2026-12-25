"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChoiceCard } from "@/components/form/ChoiceCard";
import { FormError, FormField } from "@/components/form/FormField";
import { LoadFailedLine } from "@/components/form/LoadFailedLine";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { countOf } from "@/modules/company/picking/picking-progress";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { loadOf } from "../dispatch-stops";
import { failureReasonChoices } from "../dispatch-status";
import type { TDelivery, TFailureReason } from "../dispatch.types";
import {
  useDeliveryPeople,
  useFailDelivery,
  useOpenDeliveries,
  useRetryDelivery,
} from "../services/dispatch.service.hooks";

const LATER = "later";

type TNotDeliveredDrawerProps = {
  delivery: TDelivery | null;
  open: boolean;
  onClose: () => void;
};

export function NotDeliveredDrawer(props: TNotDeliveredDrawerProps) {
  const { delivery, open, onClose } = props;

  return (
    <Drawer
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      initialPageId="not-delivered"
    >
      <Drawer.Page
        id="not-delivered"
        title="Not delivered"
        description={
          delivery
            ? `${delivery.shop.name}, ${delivery.salesOrder.soNumber}, ${countOf(delivery.pieces, "piece")}`
            : undefined
        }
      >
        {delivery ? <NotDeliveredForm delivery={delivery} /> : null}
      </Drawer.Page>
    </Drawer>
  );
}

function NotDeliveredForm(props: { delivery: TDelivery }) {
  const { delivery } = props;
  const { role, activeCompany } = useWorkspaceSession();
  const router = useRouter();
  const { close, setDirty } = useDrawerSelector();
  const canRetry = role !== "staff";
  const people = useDeliveryPeople(canRetry);
  const deliveries = useOpenDeliveries(canRetry);
  const fail = useFailDelivery();
  const retry = useRetryDelivery();
  const current = delivery.assignedTo;

  const [reason, setReason] = useState<TFailureReason | null>(null);
  const [note, setNote] = useState("");
  const [who, setWho] = useState(current?.id ?? LATER);
  const [isMissingReason, setMissingReason] = useState(false);
  // The reason is saved once; after that only the new attempt can be tried again.
  const [isSaved, setSaved] = useState(false);
  const isSending = fail.isPending || retry.isPending;
  const willRetry = canRetry && who !== LATER;

  const others = (people.data ?? []).filter(
    (person) =>
      person.id !== current?.id &&
      person.warehouses.some((item) => item.id === delivery.warehouse.id),
  );
  const choices = [
    ...(current
      ? [{ id: current.id, name: current.name, fact: "Keeps the goods in the van" }]
      : []),
    ...others.map((person) => ({
      id: person.id,
      name: person.name,
      fact: loadOf(deliveries.data ?? [], person.id).fact,
    })),
    { id: LATER, name: "Decide later", fact: "The order waits in Dispatch" },
  ];

  const save = async () => {
    if (!reason) {
      setMissingReason(true);
      return;
    }
    try {
      if (!isSaved) {
        await fail.mutateAsync({
          deliveryId: delivery.id,
          reason,
          note: note.trim() || undefined,
        });
        setSaved(true);
      }
      if (willRetry) await retry.mutateAsync({ deliveryId: delivery.id, memberId: who });
      setDirty(false);
      close();
      router.push(`/workspace/${activeCompany.slug}/dispatch`);
    } catch {
      // The message is shown above the buttons; what was saved stays saved.
    }
  };

  const failure = (fail.error ?? retry.error)?.message ?? "";

  return (
    <>
      <Drawer.Body>
        <fieldset disabled={isSaved} className="flex flex-col gap-2">
          <legend className="pb-2 text-title-sm font-semibold">Why?</legend>
          {failureReasonChoices.map((choice) => (
            <ChoiceCard
              key={choice.value}
              type="radio"
              name="reason"
              isChosen={reason === choice.value}
              onChoose={() => {
                setReason(choice.value);
                setMissingReason(false);
                setDirty(true);
              }}
              title={choice.label}
              end={<choice.icon className="size-5 shrink-0 text-muted" aria-hidden="true" />}
            />
          ))}
        </fieldset>
        <FormField label="Note for the manager" isOptional>
          {(field) => (
            <Textarea
              {...field}
              rows={3}
              maxLength={1000}
              disabled={isSaved}
              value={note}
              onChange={(event) => {
                setNote(event.target.value);
                setDirty(true);
              }}
            />
          )}
        </FormField>
        <ShowIf condition={canRetry}>
          <fieldset className="flex flex-col gap-2">
            <legend className="pb-2 text-title-sm font-semibold">Who tries again?</legend>
            {choices.map((choice) => (
              <ChoiceCard
                key={choice.id}
                type="radio"
                name="who"
                isChosen={who === choice.id}
                onChoose={() => setWho(choice.id)}
                title={choice.name}
                description={choice.fact}
              />
            ))}
            <ShowIf condition={people.isPending}>
              <Skeleton className="h-14 rounded-md" />
            </ShowIf>
            <ShowIf condition={Boolean(people.error ?? deliveries.error)}>
              <LoadFailedLine
                message="The other drivers did not load."
                error={people.error ?? deliveries.error}
                onRetry={() => {
                  people.refetch();
                  deliveries.refetch();
                }}
              />
            </ShowIf>
          </fieldset>
        </ShowIf>
        <FormError message={isMissingReason ? "Choose a reason" : failure} />
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Cancel
        </BaseButton>
        <BaseButton isLoading={isSending} onClick={() => void save()}>
          {isSaved ? "Try again" : willRetry ? "Save and try again" : "Save the reason"}
        </BaseButton>
      </Drawer.Footer>
    </>
  );
}
