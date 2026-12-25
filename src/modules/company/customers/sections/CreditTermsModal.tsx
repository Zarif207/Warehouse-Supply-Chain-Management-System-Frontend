"use client";

import type { FormEvent } from "react";
import { toast } from "sonner";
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
      <MultipageModal.Page id="terms" title={`Credit for ${shop.name}`} size="lg">
        <CreditTermsForm shop={shop} />
      </MultipageModal.Page>
    </MultipageModal>
  );
}

const MONEY = /^\d{1,10}(\.\d{1,2})?$/;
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
    creditLimit: shop.creditLimit.replace(/\.00$/, ""),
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
      onSuccess: () => {
        toast.success("Credit terms saved.");
        modal.close();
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
      <MultipageModal.Body>
        <div className="flex flex-col gap-6">
          {/* On a phone the limit comes first (9.4). */}
          <section
            className="order-2 flex flex-col gap-4 border-t border-hairline-soft pt-6 sm:order-1 sm:border-t-0 sm:pt-0"
            aria-label="Days to pay"
          >
            <h3 className="text-display-sm">
              {days === null
                ? "Days to pay"
                : days === 0
                  ? "Pay on delivery"
                  : `Pay within ${days} days`}
            </h3>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <FilterChips
                chips={dayChips}
                value={daysText}
                onChange={(value) => form.set("paymentTermsDays", value)}
                label="Common numbers of days"
              />
              <TextField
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
            {days === null ? null : <PayCalendar days={days} shopName={shop.name} />}
          </section>
          <section
            className="order-1 flex flex-col gap-4 border-hairline-soft sm:order-2 sm:border-t sm:pt-6"
            aria-label="Credit limit"
          >
            <h3 className="text-display-sm">
              {limit === null ? "Credit limit" : `Up to BDT ${formatAmount(limit)}`}
            </h3>
            <TextField
              label="Credit limit"
              unit="BDT"
              inputMode="decimal"
              value={form.values.creditLimit}
              error={form.errors.creditLimit}
              onChange={(value) => form.set("creditLimit", value)}
            />
            <FilterChips
              chips={limitChips}
              value={limit ?? ""}
              onChange={(value) => form.set("creditLimit", value)}
              label="Common limits"
            />
            {limit === null ? null : <LimitBar due={shop.due} limit={limit} />}
            <p className="text-body-sm text-muted">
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
function PayCalendar(props: { days: number; shopName: string }) {
  const { days, shopName } = props;
  const today = todayInDhaka();
  const last = addDays(today, days);
  // Whole weeks, with a few late days after the last one.
  const cells = Math.ceil((days + 6) / 14) * 14;

  return (
    <div className="flex flex-col gap-3">
      <p className="text-body-sm text-muted">
        Example: goods delivered today, {formatDayMonth(today)}.
      </p>
      {days > longestDrawn ? null : (
        <ol aria-hidden="true" className="grid grid-cols-7 gap-1 sm:grid-cols-14">
          {Array.from({ length: cells }, (_, index) => {
            const day = addDays(today, index);
            return (
              <li
                key={day}
                className={cn(
                  "flex h-11 flex-col items-center justify-center rounded-xs text-caption-sm tabular-nums",
                  index === days
                    ? "bg-primary font-semibold text-on-primary"
                    : index === 0
                      ? "bg-ink font-semibold text-canvas"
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
          <dd className="text-muted">{shopName} shows in red</dd>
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
    <div className="flex h-12 overflow-hidden rounded-sm border border-ink text-body-sm font-semibold tabular-nums">
      {share > 0 ? (
        <span
          className={cn(
            "flex min-w-fit items-center justify-center px-3 text-canvas",
            isOver ? "bg-error-strong" : "bg-ink",
          )}
          style={{ width: `${share}%` }}
        >
          {formatAmount(due)}
          {isOver ? " owed, over the limit" : null}
        </span>
      ) : null}
      {isOver ? null : (
        <span className="flex flex-1 items-center justify-center px-3 whitespace-nowrap">
          {formatAmount(left)} left
        </span>
      )}
    </div>
  );
}
