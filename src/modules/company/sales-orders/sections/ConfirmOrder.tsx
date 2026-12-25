"use client";

import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { PackArt } from "@/components/art/PackArt";
import { Avatar } from "@/components/Avatar";
import { UnderlineTabs } from "@/components/data-table/UnderlineTabs";
import { ErrorState } from "@/components/ErrorState";
import { FormError } from "@/components/form/FormField";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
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
import { shelvesToHold, type TFreeShelf } from "../held-stock";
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
  onCancel?: () => void;
};

export function ConfirmOrder(props: TConfirmOrderProps) {
  const { order, base, confirmation, onCancel } = props;
  const router = useRouter();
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
  const shelves = shownStock?.data
    ? shelvesToHold(shownStock.data, order.warehouse.id, shown.quantityOrdered)
    : [];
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
        onSuccess: () => {
          toast.success(`${order.soNumber} is confirmed. The stock is held.`);
          router.replace(`${base}/sales-orders/${order.id}`);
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

  return (
    <>
      <Panel className="flex flex-col gap-3 px-4 py-6 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="text-caption-sm text-muted">
            <Link
              href={`${base}/sales-orders/${order.id}`}
              className="underline underline-offset-4"
            >
              {order.soNumber}
            </Link>{" "}
            / Confirm
          </p>
          <h1 className="text-display-xl text-balance break-words">{titleOf(shown)}</h1>
          <p className="text-body-sm text-muted">{shelfFacts(shelves)}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-body-sm">
          <li className="flex items-center gap-2">
            <span className="size-4 rounded-xs bg-primary" aria-hidden="true" />
            For {shop.name}
            <strong>{formatCount(Math.min(shown.quantityOrdered, shown.available))}</strong>
          </li>
          <li className="flex items-center gap-2">
            <span
              className={cn("size-4 rounded-xs", toneOf(shown.product.name).ground)}
              aria-hidden="true"
            />
            Free after that
            <strong>{formatCount(Math.max(0, shown.available - shown.quantityOrdered))}</strong>
          </li>
        </ul>
      </Panel>

      <ShowIf condition={order.items.length > 1}>
        <Panel className="px-4 sm:px-6">
          <UnderlineTabs
            label="Products of the order"
            value={shown.id}
            onChange={setShownId}
            tabs={order.items.map((item) => ({
              value: item.id,
              label: `${item.product.name}: ${item.available < item.quantityOrdered ? "short" : "enough"}`,
            }))}
          />
        </Panel>
      </ShowIf>

      <Panel className="overflow-hidden">
        {shownStock?.error ? (
          <ErrorState error={shownStock.error} onRetry={() => shownStock.refetch()} />
        ) : (
          <SmoothResizeWrapper>
            {shownStock?.data ? (
              <Packs name={shown.product.name} shelves={shelves} />
            ) : (
              <div className="p-4" aria-busy="true" aria-label="Loading the shelves">
                <Skeleton className="h-72 w-full rounded-md" />
              </div>
            )}
          </SmoothResizeWrapper>
        )}
      </Panel>

      <ShowIf condition={needsReason || short.length > 0}>
        <Panel className="flex flex-col gap-4 px-4 py-4 sm:px-6">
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
              <Label htmlFor="override-reason" className="font-semibold text-ink">
                Why do you confirm it?
              </Label>
              <Textarea
                id="override-reason"
                ref={reasonField}
                className="min-h-16"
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
        </Panel>
      </ShowIf>

      <Panel className="sticky bottom-16 z-10 flex flex-col gap-3 px-4 py-4 shadow-float sm:px-6 md:bottom-0">
        <FormError message={error} />
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Avatar
              name={shop.name}
              className={cn("size-12", toneOf(shop.name).ground, toneOf(shop.name).art)}
            />
            <div className="min-w-0">
              <p className="truncate text-title-md">
                {shop.name}, {formatMoney(order.totalAmount)}
              </p>
              <p className="text-body-sm text-muted">
                {order.soNumber}, {creditUse(exposure, shop.creditLimit)}
              </p>
            </div>
          </div>
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:*:flex-1 md:*:flex-none">
            <ShowIf condition={!!onCancel}>
              <BaseButton variant="secondary" onClick={onCancel}>
                Cancel order
              </BaseButton>
            </ShowIf>
            <BaseButton
              onClick={confirm}
              disabled={isStockPending}
              isLoading={confirmation.isPending}
            >
              <Check aria-hidden="true" />
              Confirm and hold {formatCount(order.pieces)}
            </BaseButton>
          </div>
        </div>
      </Panel>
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
  return `uses ${Math.round((Number(exposure) / cap) * 100)} percent of the credit limit`;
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
              pack.isHeld ? "border-2 border-primary bg-primary-soft" : tone.ground,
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
      <p className="flex flex-wrap items-center justify-between gap-2 bg-ink px-4 py-4 text-body-sm text-canvas sm:px-6">
        <span className="font-semibold">{shelves.map((shelf) => shelf.code).join(", ")}</span>
        <span>Goods that expire first are held first</span>
      </p>
    </div>
  );
}
