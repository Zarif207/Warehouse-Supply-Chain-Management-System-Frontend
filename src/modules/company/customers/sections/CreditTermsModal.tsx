"use client";

import type { FormEvent } from "react";
import { ShopFront, shopAwning } from "../art/ShopFront";
import {
  MODAL_KEYS,
  successErrorModalPages,
} from "@/components/reusable-components/modal/multipage-modal/variations/successError";
import { formatMoney } from "@/lib/money";
import { FilterChips } from "@/components/data-table/FilterChips";
import { FormError, TextField } from "@/components/form/FormField";
import { useDirtyGuard, useDraft } from "@/components/form/useDraft";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { addDays, formatDayMonth, formatWeekday, todayInDhaka } from "@/lib/formatDate";
import { compareMoney, subtractMoney } from "@/lib/money";
import { isWholeNumberAtLeast } from "@/lib/validation";
import type { TCreditTermsBody, TShop } from "../customers.types";
import { useUpdateCreditTerms } from "../services/customers.service.hooks";
import { formatAmount, usedShare } from "../shop-labels";

type TCreditTermsModalProps = { shop: TShop; isOpen: boolean; onClose: () => void };

export function CreditTermsModal(props: TCreditTermsModalProps) {
  const { shop, isOpen, onClose } = props;

  return (
    <MultipageModal open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="terms">
      <MultipageModal.Page
        id="terms"
        title={`Credit for ${shop.name}`}
        description={[shop.contactPerson, shop.area].filter(Boolean).join(", ")}
        size="xl"
      >
        <CreditTermsForm shop={shop} />
      </MultipageModal.Page>
      {successErrorModalPages()}
    </MultipageModal>
  );
}

const MONEY = /^\d{1,10}(\.\d{1,2})?$/;
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dayChips = [7, 15, 30].map((days) => ({ value: String(days), label: `${days} days` }));
const limitChips = ["0", "5000", "15000", "30000"].map((value) => ({
  value,
  label: formatAmount(value),
}));
// Longer than this the calendar is too long to draw.
const longestDrawn = 55;

function plainAmount(value: string) {
  return value.replace(/,/g, "").trim();
}

function CreditTermsForm(props: { shop: TShop }) {
  const { shop } = props;
  const modal = useMultipageModalSelector();
  const update = useUpdateCreditTerms(shop.id);
  const form = useDraft({
    creditLimit: formatAmount(shop.creditLimit),
    paymentTermsDays: String(shop.paymentTermsDays),
  });
  useDirtyGuard(form.isDirty, modal.setDirty);

  const limitText = plainAmount(form.values.creditLimit);
  const limit = MONEY.test(limitText) ? limitText : null;
  const daysText = form.values.paymentTermsDays;
  const days = daysText && Number(daysText) <= 365 ? Number(daysText) : null;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const errors: Record<string, string> = {};
    if (limit === null) errors.creditLimit = "Write 0 or more";
    if (!isWholeNumberAtLeast(daysText, 0) || days === null) {
      errors.paymentTermsDays = "Write 0 to 365";
    }
    form.setErrors(errors);
    if (limit === null || days === null) return;

    // Only what changed is sent.
    const body: TCreditTermsBody = {};
    if (compareMoney(limit, shop.creditLimit) !== 0) body.creditLimit = limit;
    if (days !== shop.paymentTermsDays) body.paymentTermsDays = days;
    if (Object.keys(body).length === 0) {
      modal.close();
      return;
    }

    update.mutate(body, {
      onSuccess: (saved) => {
        modal.setDirty(false);
        modal.goTo(MODAL_KEYS.success, {
          title: "Credit terms saved",
          message: `${saved.name} can owe up to ${formatMoney(saved.creditLimit)} and has ${saved.paymentTermsDays} days to pay.`,
        });
      },
      onError: (error) => {
        if (isApiError(error) && error.kind === "validation") {
          const fields = toFieldErrors(error);
          if (fields.creditLimit) {
            form.setErrors({ creditLimit: "Write 0 or more" });
            return;
          }
        }
        form.fail(error);
      },
    });
  };

  return (
    <form noValidate onSubmit={submit}>
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-4 px-8 pt-3">
          <div className="pb-3">
            <p className="font-semibold">{shop.name} can owe up to</p>
            <p className="text-display-xl">
              {limit === null ? "Enter a limit" : formatMoney(limit)}
            </p>
            <p className="font-semibold">
              {days === null ? "Enter days to pay" : `and has ${days} days to pay`}
            </p>
          </div>
          <div className="hidden w-40 rounded-t-md bg-canvas p-2 sm:block">
            <ShopFront name={shop.name} awning={shopAwning(shop.name)} />
          </div>
        </div>
        <div className="road h-4" />
      </div>
      <MultipageModal.Body className="gap-3 py-4">
        <div className="grid gap-4 md:grid-cols-2">
          <section
            className="flex flex-col gap-3 rounded-md p-4 shadow-card"
            aria-label="Days to pay"
          >
            <h3 className="text-title-md">Days to pay</h3>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <FilterChips
                chips={dayChips}
                value={daysText}
                onChange={(value) => form.set("paymentTermsDays", value)}
                label="Common numbers of days"
              />
              <TextField
                placeholder="15"
                label="Days"
                unitAfter="days"
                inputMode="numeric"
                maxLength={3}
                className="sm:w-40"
                value={daysText}
                error={form.errors.paymentTermsDays}
                onChange={(value) => form.set("paymentTermsDays", value.replace(/\D/g, ""))}
              />
            </div>
            {days === null ? null : <PayCalendar days={days} />}
          </section>
          {/* On a phone the limit comes first (9.4). */}
          <section
            className="flex flex-col gap-4 rounded-md p-4 shadow-card max-md:order-first"
            aria-label="Credit limit"
          >
            <h3 className="text-title-md">Credit limit</h3>
            <TextField
              placeholder="50000"
              label="Limit"
              unit="BDT"
              inputMode="decimal"
              value={form.values.creditLimit}
              error={form.errors.creditLimit}
              onChange={(value) => form.set("creditLimit", value)}
              onBlur={() => limit !== null && form.set("creditLimit", formatAmount(limit))}
            />
            <FilterChips
              chips={limitChips}
              value={limit ?? ""}
              onChange={(value) => form.set("creditLimit", formatAmount(value))}
              label="Common limits"
            />
            {limit === null ? null : <LimitBar due={shop.due} limit={limit} />}
            <p className="rounded-sm bg-surface-soft px-4 py-3 text-body-sm text-muted">
              An order above the limit is still possible, but you have to write a reason.
            </p>
          </section>
        </div>
        <p className="text-body-sm text-muted">
          This counts for new orders. Orders already confirmed do not change.
        </p>
        <FormError message={form.formError} />
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={modal.requestClose}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={update.isPending}>
          Save credit terms
        </BaseButton>
      </MultipageModal.Footer>
    </form>
  );
}

// From the day the goods arrive to the last day to pay. Today stands for the day of delivery.
function PayCalendar(props: { days: number }) {
  const { days } = props;
  const today = todayInDhaka();
  const last = addDays(today, days);
  // Empty places before today, so each day stands under its weekday.
  const lead = new Date(`${today}T00:00:00Z`).getUTCDay();
  // Whole weeks, with a few late days after the last one.
  const cells = Math.ceil((lead + days + 6) / 14) * 14 - lead;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-body-sm text-muted">
        Example: goods delivered today, {formatDayMonth(today)}.
      </p>
      {days > longestDrawn ? null : (
        <ol aria-hidden="true" className="grid grid-cols-7 gap-1">
          {weekdays.map((weekday) => (
            <li key={weekday} className="text-center text-caption-sm text-muted">
              {weekday}
            </li>
          ))}
          {Array.from({ length: lead }, (_, index) => (
            <li key={index} />
          ))}
          {Array.from({ length: cells }, (_, index) => {
            const day = addDays(today, index);
            return (
              <li
                key={day}
                className={cn(
                  "flex h-9 flex-col items-center justify-center rounded-xs text-caption-sm tabular-nums",
                  index === days
                    ? "bg-primary font-semibold text-on-primary"
                    : index === 0
                      ? "bg-canvas font-semibold text-ink shadow-card"
                      : index < days
                        ? "bg-primary-soft text-ink"
                        : "bg-surface-strong text-muted",
                )}
              >
                {Number(day.slice(8))}
                {day.endsWith("-01") ? (
                  <span className="text-micro leading-none">{formatDayMonth(day).slice(2)}</span>
                ) : null}
              </li>
            );
          })}
        </ol>
      )}
      <dl className="grid grid-cols-3 gap-2 text-body-sm">
        <div>
          <dt className="font-semibold">Goods arrive</dt>
          <dd className="text-muted">{formatDayMonth(today)}</dd>
        </div>
        <div className="text-center">
          <dt className="font-semibold text-primary-text">Last day to pay</dt>
          <dd className="text-muted">{formatWeekday(last)}</dd>
        </div>
        <div className="text-right">
          <dt className="font-semibold">Late</dt>
          <dd className="text-muted">Shows in red</dd>
        </div>
      </dl>
    </div>
  );
}

// What is owed now against the limit being typed.
function LimitBar(props: { due: string; limit: string }) {
  const { due, limit } = props;
  const share = usedShare({ due, creditLimit: limit });
  const left = subtractMoney(limit, due);
  const isOver = compareMoney(left, "0") < 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-5 gap-2" aria-label={`${share}% of credit limit used`}>
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} className="relative h-12 overflow-hidden rounded-sm bg-primary-soft">
            <span
              className={cn(
                "absolute inset-x-0 bottom-0",
                isOver ? "bg-error-strong" : "bg-primary",
              )}
              style={{ height: `${Math.max(0, Math.min(100, (share - index * 10) * 10))}%` }}
            />
          </span>
        ))}
      </div>
      <p className="text-body-sm text-muted">
        {formatAmount(due)} owed,{" "}
        {isOver
          ? `${formatAmount(subtractMoney(due, limit))} over limit`
          : `${formatAmount(left)} left`}
        . Each box is {formatMoney((Number(limit) / 10).toFixed(2))}.
      </p>
    </div>
  );
}
