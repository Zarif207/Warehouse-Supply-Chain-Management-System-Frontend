"use client";

import { UserRoundX } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { FormError } from "@/components/form/FormField";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatWeekday } from "@/lib/formatDate";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { loadOf } from "../dispatch-stops";
import type { TDelivery, TDeliveryOrder, TDeliveryPerson } from "../dispatch.types";
import {
  useAssignDelivery,
  useDeliveryOrder,
  useDeliveryPeople,
  useOpenDeliveries,
  useRetryDelivery,
} from "../services/dispatch.service.hooks";
import { CityMap, type TPin } from "./CityMap";

export type TAssignTarget = {
  salesOrderId: string;
  // Set for a failed delivery: the new attempt is made from it.
  retryDeliveryId: string | null;
};

const personFills = ["fill-info", "fill-pack-brown", "fill-success", "fill-warning", "fill-luxe"];

type TAssignModalProps = { target: TAssignTarget | null; onClose: () => void };

export function AssignModal(props: TAssignModalProps) {
  const { target, onClose } = props;
  const order = useDeliveryOrder(target?.salesOrderId ?? null);
  const data = order.data;
  const goods =
    data && data.items.length === 1
      ? `${data.pieces} ${data.items[0].product.name}`
      : `${data?.pieces ?? 0} pieces`;
  const wanted = data?.requestedDeliveryDate
    ? `, wanted on ${formatWeekday(data.requestedDeliveryDate)}`
    : "";

  return (
    <MultipageModal
      open={target !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      initialPageId="assign"
    >
      <MultipageModal.Page
        id="assign"
        size="lg"
        title={data ? `Who delivers to ${data.shop.name}?` : "Who delivers?"}
        description={
          data
            ? `${goods}${data.area ? ` to ${data.area}` : ""}${wanted}`
            : "Choose a person of this warehouse."
        }
      >
        {target ? (
          <AssignStep
            key={target.salesOrderId}
            target={target}
            order={data}
            orderError={order.error}
            onRetry={() => void order.refetch()}
          />
        ) : null}
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

type TAssignStepProps = {
  target: TAssignTarget;
  order: TDeliveryOrder | undefined;
  orderError: Error | null;
  onRetry: () => void;
};

function AssignStep(props: TAssignStepProps) {
  const { target, order, orderError, onRetry } = props;
  const { role, activeCompany } = useWorkspaceSession();
  const { close, goTo } = useMultipageModalSelector();
  const people = useDeliveryPeople(true);
  const deliveries = useOpenDeliveries();
  const assign = useAssignDelivery();
  const retry = useRetryDelivery();
  const [chosenId, setChosenId] = useState<string | null>(null);

  const error = orderError ?? people.error ?? deliveries.error;
  if (error) {
    return (
      <ErrorState
        error={error}
        onRetry={() => {
          onRetry();
          void people.refetch();
          void deliveries.refetch();
        }}
      />
    );
  }

  const open = deliveries.data ?? [];
  const rows = (people.data ?? [])
    .filter((person) => person.warehouses.some((item) => item.id === order?.warehouse.id))
    .map((person, index) => ({
      person,
      load: loadOf(open, person.id),
      fill: personFills[index % personFills.length],
    }));
  // Somebody who already goes there is suggested, then whoever has the least to do.
  const suggested =
    rows.find((row) => order?.area && row.load.areas.includes(order.area)) ??
    [...rows].sort((a, b) => a.load.count - b.load.count)[0];
  const chosen = rows.find((row) => row.person.id === chosenId) ?? suggested;
  const isSending = assign.isPending || retry.isPending;

  const give = async () => {
    if (!chosen || !order) return;
    try {
      if (target.retryDeliveryId) {
        await retry.mutateAsync({ deliveryId: target.retryDeliveryId, memberId: chosen.person.id });
      } else {
        await assign.mutateAsync({ salesOrderId: order.id, memberId: chosen.person.id });
      }
      goTo(MODAL_KEYS.success, {
        title: `${chosen.person.name} has it.`,
        message: `${order.soNumber} for ${order.shop.name} waits to be loaded.`,
      });
    } catch {
      // The message is shown above the buttons.
    }
  };

  return (
    <CustomSuspense
      isLoading={!order || people.isPending}
      fallback={
        <MultipageModal.Body>
          <Skeleton className="h-18 w-full" />
          <Skeleton className="h-18 w-full" />
        </MultipageModal.Body>
      }
    >
      <MultipageModal.Body>
        <div className="grid gap-5 md:grid-cols-2">
          <NoResultFoundWrapper
            data={rows}
            fallback={
              <EmptyState
                icon={UserRoundX}
                title="Nobody in this warehouse can deliver."
                className="md:col-span-2"
                action={
                  role === "owner" ? (
                    <Button asChild>
                      <Link href={`/workspace/${activeCompany.slug}/employees`}>Invite</Link>
                    </Button>
                  ) : undefined
                }
              />
            }
          >
            <ul className="flex flex-col gap-3">
              {rows.map((row) => (
                <li key={row.person.id}>
                  <PersonRow
                    person={row.person}
                    fact={row.load.fact}
                    count={row.load.count}
                    isChosen={row.person.id === chosen?.person.id}
                    onChoose={() => setChosenId(row.person.id)}
                  />
                </li>
              ))}
            </ul>
            <CityMap className="hidden md:flex" pins={pinsFor(order, rows)} />
          </NoResultFoundWrapper>
        </div>
        <FormError message={(assign.error ?? retry.error)?.message ?? ""} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="soft" onClick={close}>
          Later
        </BaseButton>
        <BaseButton isLoading={isSending} disabled={!chosen} onClick={() => void give()}>
          {chosen ? `Give it to ${chosen.person.name}` : "Give it"}
        </BaseButton>
      </MultipageModal.Footer>
    </CustomSuspense>
  );
}

function pinsFor(
  order: TDeliveryOrder | undefined,
  rows: { person: TDeliveryPerson; load: { deliveries: TDelivery[] }; fill: string }[],
): TPin[] {
  if (!order) return [];
  const stops = rows.flatMap((row) =>
    row.load.deliveries.map((delivery) => ({
      key: delivery.id,
      area: delivery.shop.area ?? null,
      text: row.person.name.charAt(0).toUpperCase(),
      name: `${row.person.name}, ${delivery.shop.name}`,
      fill: row.fill,
    })),
  );
  const shop: TPin = {
    key: "shop",
    area: order.area,
    text: order.shop.name.charAt(0).toUpperCase(),
    name: order.shop.name,
    fill: "fill-primary",
    isBig: true,
    caption: order.shop.name,
  };
  return [shop, ...stops];
}

type TPersonRowProps = {
  person: TDeliveryPerson;
  fact: string;
  count: number;
  isChosen: boolean;
  onChoose: () => void;
};

function PersonRow(props: TPersonRowProps) {
  const { person, fact, count, isChosen, onChoose } = props;
  return (
    <button
      type="button"
      aria-pressed={isChosen}
      onClick={onChoose}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-md border p-4 text-left",
        isChosen ? "border-ink ring-1 ring-ink" : "border-hairline hover:border-border-strong",
      )}
    >
      <Avatar name={person.name} className="size-11" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-title-sm font-semibold">{person.name}</span>
        <span className="text-body-sm text-muted">{fact}</span>
      </span>
      <span className="text-body-sm font-semibold">{count === 0 ? "Free" : count}</span>
    </button>
  );
}
