"use client";

import { Check } from "lucide-react";
import { useRef, useState } from "react";
import { PackArt } from "@/components/art/PackArt";
import { ShopArt } from "@/components/art/ShopArt";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { UnderlineTabs } from "@/components/data-table/UnderlineTabs";
import { ErrorState } from "@/components/ErrorState";
import { FormError } from "@/components/form/FormField";
import { Panel } from "@/components/Panel";
import { ProgressBar } from "@/components/ProgressBar";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { addMoney, compareMoney, formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import { holdAsPlanned, shelvesToHold, type TFreeShelf } from "../held-stock";
import type { TSalesOrderDetail, TSalesOrderItem } from "../sales-orders.types";
import { useProductStocks, useSalesOrderCommand } from "../services/sales-orders.service.hooks";
import { Warning } from "./NumberPad";

// Drawn packs at most, on a wide screen and on a phone; the rest is a number.
const MOST_PACKS = 90;
const MOST_PACKS_ON_PHONE = 60;

type TConfirmOrderProps = {
  order: TSalesOrderDetail;
  base: string;
  confirmation: ReturnType<typeof useSalesOrderCommand>;
  isOpen: boolean;
  onClose: () => void;
};

export function ConfirmOrder(props: TConfirmOrderProps) {
  const { order, isOpen, onClose } = props;
  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="ask">
      <MultipageModal.Page
        id="ask"
        size="xl"
        title={`Confirm ${order.soNumber}`}
        description={`${order.shop.name}, entered by ${order.enteredBy.name}`}
      >
        <ConfirmQuestion {...props} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

function ConfirmQuestion(props: TConfirmOrderProps) {
  const { order, confirmation } = props;
  const { close, goTo } = useMultipageModalSelector();
  const [shownId, setShownId] = useState(order.items[0]?.id ?? "");
  const [reason, setReason] = useState("");
  const [isReasonMissing, setReasonMissing] = useState(false);
  // The server can find the credit limit passed when the page did not.
  const [isReasonAsked, setReasonAsked] = useState(false);
  const [error, setError] = useState("");
  const reasonField = useRef<HTMLTextAreaElement>(null);
  const stocks = useProductStocks(order.items.map((item) => item.product.id));

  const { shop } = order;
  const shown = order.items.find((item) => item.id === shownId) ?? order.items[0];
  const shownStock = stocks[order.items.indexOf(shown)];
  const free = shownStock?.data
    ? shelvesToHold(shownStock.data, order.warehouse.id, shown.quantityOrdered)
    : [];
  const shelves = shown?.planned ? holdAsPlanned(free, shown.planned) : free;
  const exposure = addMoney(shop.due, order.totalAmount);
  const isOverLimit = compareMoney(exposure, shop.creditLimit) > 0;
  const needsReason = isOverLimit || isReasonAsked;
  const short = order.items.filter((item) => item.available < item.quantityOrdered);
  const isStockPending = stocks.some((stock) => stock.isPending);

  const confirm = () => {
    setError("");
    if (needsReason && !reason.trim()) {
      reasonField.current?.focus();
      return setReasonMissing(true);
    }
    confirmation.mutate(
      { command: "confirm", creditOverrideReason: needsReason ? reason.trim() : undefined },
      {
        onSuccess: (result) => {
          const held = result.items.flatMap((item) =>
            item.reservations.map(
              (reservation) =>
                `${formatCount(reservation.quantity)} ${item.product.name} · shelf ${reservation.shelf.code}${reservation.batch ? `, batch ${reservation.batch.batchNumber}` : ""}${reservation.batch?.expiryDate ? `, best before ${formatDate(reservation.batch.expiryDate)}` : ""}`,
            ),
          );
          goTo(MODAL_KEYS.success, {
            title: `${order.soNumber} is confirmed`,
            message: held.length
              ? held.join("; ")
              : "The order is confirmed. Reservation details are not available.",
          });
        },
        onError: (failure) => {
          if (!isApiError(failure)) return setError("Nothing changed. Please try again.");
          if (failure.code === "CREDIT_LIMIT_REASON_REQUIRED") return setReasonAsked(true);
          setError(
            failure.code === "INVALID_STATUS_TRANSITION"
              ? "This order was just confirmed."
              : failure.message,
          );
        },
      },
    );
  };

  const failedRead = stocks.some((stock) => stock.error);
  return (
    <>
      <MultipageModal.Body className="gap-4">
        <div className="grid gap-4 lg:grid-cols-3">
          <Panel className="min-w-0 p-4 lg:col-span-2">
            <ShowIf condition={order.items.length > 1}>
              <UnderlineTabs
                label="Products of the order"
                value={shown?.id ?? ""}
                onChange={setShownId}
                tabs={order.items.map((item) => ({ value: item.id, label: item.product.name }))}
              />
            </ShowIf>
            {shown ? (
              <>
                <h2 className="text-display-sm">{titleOf(shown)}</h2>
                <p className="text-caption-sm text-muted">
                  {shelfFacts(shelves) || "Shelf details not available."}
                </p>
                <ShowIf condition={!shown.planned}>
                  <p className="text-caption-sm text-muted">
                    Estimated from current free stock; final shelf and batch are assigned by the
                    server.
                  </p>
                </ShowIf>
                {shownStock?.error ? (
                  <ErrorState error={shownStock.error} onRetry={() => shownStock.refetch()} />
                ) : (
                  <SmoothResizeWrapper>
                    {shownStock?.data ? (
                      <Packs name={shown.product.name} shelves={shelves} />
                    ) : (
                      <Skeleton className="h-36 w-full" />
                    )}
                  </SmoothResizeWrapper>
                )}
                <div className="flex flex-wrap gap-4 text-body-sm">
                  <p>
                    <span className="mr-2 inline-block size-3 rounded-sm bg-primary" />
                    {formatCount(Math.min(shown.quantityOrdered, shown.available))} for {shop.name}
                  </p>
                  <p className="text-muted">
                    {formatCount(Math.max(0, shown.available - shown.quantityOrdered))} free after
                    that
                  </p>
                </div>
              </>
            ) : (
              <p>No products on this order.</p>
            )}
          </Panel>
          <Panel className="flex flex-col gap-3 p-4">
            <ShopArt
              awning="text-primary"
              goods={order.items.map((item) => ({ name: item.product.name, category: null }))}
              className="mx-auto w-40"
            />
            <div>
              <h3 className="font-semibold">{shop.name}</h3>
              <p className="text-body-sm text-muted">
                {[shop.contactPerson, shop.phone].filter(Boolean).join(", ")}
              </p>
            </div>
            <p className="flex justify-between gap-3 border-t border-hairline-soft pt-3">
              <span className="text-muted">Order total</span>
              <strong>{formatMoney(order.totalAmount)}</strong>
            </p>
            <ProgressBar
              label="Share of the credit limit in use"
              tone={isOverLimit ? "primary" : "success"}
              className="h-2"
              value={Number(exposure)}
              max={Number(shop.creditLimit)}
            />
            <p className="text-caption-sm text-muted">
              With this order: {creditUse(exposure, shop.creditLimit)}
            </p>
          </Panel>
        </div>
        {short.map((item) => (
          <Warning key={item.id}>
            Only {formatCount(item.available)} {item.product.name} are free. This order needs{" "}
            {formatCount(item.quantityOrdered)}. To send less, cancel this order and enter a new
            one.
          </Warning>
        ))}
        <ShowIf condition={needsReason}>
          <Warning>
            This order takes {shop.name} to {formatMoney(exposure)}, above the limit of{" "}
            {formatMoney(shop.creditLimit)}. Give a reason to confirm it.
          </Warning>
          <div className="flex flex-col gap-2">
            <Label htmlFor="override-reason">Why do you confirm it?</Label>
            <Textarea
              placeholder="The shop pays on Thursday"
              id="override-reason"
              ref={reasonField}
              value={reason}
              maxLength={500}
              aria-invalid={isReasonMissing || undefined}
              onChange={(event) => {
                setReason(event.target.value);
                setReasonMissing(false);
              }}
            />
            <FieldError>{isReasonMissing ? "Write a short reason." : ""}</FieldError>
          </div>
        </ShowIf>
        <FormError message={error} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={close}>
          Cancel
        </BaseButton>
        <BaseButton
          disabled={
            !shown || isStockPending || failedRead || short.length > 0 || order.status !== "PENDING"
          }
          isLoading={confirmation.isPending}
          onClick={confirm}
        >
          <Check />
          Confirm and hold {formatCount(order.pieces)}
        </BaseButton>
      </MultipageModal.Footer>
    </>
  );
}

function titleOf(item: TSalesOrderItem) {
  const { quantityOrdered, available, product } = item;
  if (available < quantityOrdered) {
    return `Only ${formatCount(available)} of ${formatCount(quantityOrdered)} ${product.name} are free`;
  }
  return `Hold ${formatCount(quantityOrdered)} of the ${formatCount(available)} ${product.name}`;
}

// "Shelf A-01-03, batch MJ-2412, best before 30 Jun 2027", for every shelf goods come from.
function shelfFacts(shelves: TFreeShelf[]) {
  return shelves
    .filter((shelf) => shelf.held > 0)
    .map((shelf) =>
      [
        `Shelf ${shelf.code}`,
        shelf.batchNumber ? `batch ${shelf.batchNumber}` : "",
        shelf.expiryDate ? `best before ${formatDate(shelf.expiryDate)}` : "",
      ]
        .filter(Boolean)
        .join(", "),
    )
    .join(". ");
}

function creditUse(exposure: string, limit: string) {
  const cap = Number(limit);
  if (cap <= 0) return "the shop has no credit limit";
  // A rounded share for reading only; no money is computed from it.
  return `${Math.round((Number(exposure) / cap) * 100)} percent of the ${formatMoney(limit)} limit`;
}

// Every free piece of the shelves as a pack, the held ones in primary.
function Packs(props: { name: string; shelves: TFreeShelf[] }) {
  const { name, shelves } = props;
  const tone = toneOf(name);
  const kind = packKindOf(name);
  const total = shelves.reduce((sum, shelf) => sum + shelf.free, 0);
  const packs: { key: string; isHeld: boolean }[] = [];
  for (const shelf of shelves) {
    for (let index = 0; index < shelf.free && packs.length < MOST_PACKS; index += 1) {
      packs.push({ key: `${shelf.id}:${index}`, isHeld: index < shelf.held });
    }
  }

  if (total === 0) {
    return <p className="p-8 text-center text-body-sm text-muted">No piece is on a shelf.</p>;
  }

  return (
    <div>
      <div
        role="img"
        aria-label={`${formatCount(total)} pieces on the shelves`}
        className="grid grid-cols-6 gap-2 p-4 sm:grid-cols-10 sm:p-6 xl:grid-cols-15"
      >
        {packs.map((pack, index) => (
          <span
            key={pack.key}
            className={cn(
              "flex aspect-square items-center justify-center rounded-sm",
              pack.isHeld ? "border border-primary bg-primary-soft" : tone.ground,
              index >= MOST_PACKS_ON_PHONE && "max-sm:hidden",
            )}
          >
            <PackArt kind={kind} className={cn("size-2/3", tone.art)} />
          </span>
        ))}
        <ShowIf condition={total > MOST_PACKS_ON_PHONE}>
          <span className="col-span-2 flex items-center justify-center text-title-md sm:hidden">
            +{formatCount(total - MOST_PACKS_ON_PHONE)}
          </span>
        </ShowIf>
        <ShowIf condition={total > MOST_PACKS}>
          <span className="col-span-2 flex items-center justify-center text-title-md max-sm:hidden">
            +{formatCount(total - MOST_PACKS)}
          </span>
        </ShowIf>
      </div>
      <p className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline-soft px-4 py-4 text-body-sm text-muted sm:px-6">
        <span className="font-semibold">{shelves.map((shelf) => shelf.code).join(", ")}</span>
        <span>Goods that expire first are held first</span>
      </p>
    </div>
  );
}
