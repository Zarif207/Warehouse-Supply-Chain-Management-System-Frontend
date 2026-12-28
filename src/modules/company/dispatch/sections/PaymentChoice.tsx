import type { RefObject } from "react";
import { TextField } from "@/components/form/FormField";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { cn } from "@/lib/cn";
import { compareMoney, formatMoney } from "@/lib/money";
import { paymentMethodLabels } from "../dispatch-status";
import { paymentMethods, type TPaymentMethod } from "../dispatch.types";

export type TQuickAmount = "nothing" | "part" | "all";

type TPaymentChoiceProps = {
  amount: string;
  onAmount: (amount: string) => void;
  amountError: string;
  amountRef: RefObject<HTMLDivElement | null>;
  method: TPaymentMethod;
  onMethod: (method: TPaymentMethod) => void;
  reference: string;
  onReference: (reference: string) => void;
  quick: TQuickAmount | null;
  onQuick: (quick: TQuickAmount) => void;
  due: string;
  paid: string;
};

export function PaymentChoice(props: TPaymentChoiceProps) {
  const {
    method,
    onMethod,
    reference,
    onReference,
    quick,
    onQuick,
    due,
    paid,
    amount,
    onAmount,
    amountError,
    amountRef,
  } = props;
  const isPartTyped = quick === "part" && compareMoney(paid, "0") > 0;
  const amounts: { value: TQuickAmount; title: string; note: string }[] = [
    { value: "nothing", title: "Nothing", note: "Pays later" },
    {
      value: "part",
      title: isPartTyped ? formatMoney(paid) : "A part",
      note: isPartTyped ? "A part" : "Type it",
    },
    { value: "all", title: formatMoney(due), note: "All" },
  ];
  const card = "flex min-h-14 cursor-pointer items-center gap-3 rounded-md border p-3 text-left";
  const chosen = "border-primary-soft bg-primary-soft text-primary-text";
  const other = "border-hairline hover:bg-surface-soft";
  const radio = (selected: boolean) => (
    <span
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full",
        selected ? "bg-primary" : "border border-hairline bg-canvas",
      )}
    >
      {selected ? <span className="size-2 rounded-full bg-canvas" /> : null}
    </span>
  );
  return (
    <div className="flex flex-col gap-5 p-6">
      <div role="group" aria-label="Quick amounts" className="grid grid-cols-3 gap-2">
        {amounts.map((item) => (
          <button
            type="button"
            key={item.value}
            aria-pressed={item.value === quick}
            onClick={() => onQuick(item.value)}
            // Three across leaves no room beside the dot on a phone, so the words go under it.
            className={cn(
              card,
              "max-sm:flex-col max-sm:items-start max-sm:gap-2",
              item.value === quick ? chosen : other,
            )}
          >
            {radio(item.value === quick)}
            <span>
              <span className="block text-body-sm font-semibold">{item.title}</span>
              <span className="text-caption-sm text-muted">{item.note}</span>
            </span>
          </button>
        ))}
      </div>
      <div ref={amountRef}>
        <TextField
          placeholder="1000"
          label="How much did they pay?"
          unit="BDT"
          inputMode="decimal"
          autoComplete="off"
          value={amount}
          onChange={onAmount}
          error={amountError}
        />
      </div>
      <div>
        <h2 className="mb-3 text-body-sm font-semibold">How did they pay?</h2>
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Payment method">
          {paymentMethods.map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={value === method}
              onClick={() => onMethod(value)}
              className={cn(card, value === method ? chosen : other)}
            >
              {radio(value === method)}
              <span className="font-semibold">{paymentMethodLabels[value]}</span>
            </button>
          ))}
        </div>
      </div>
      <SmoothResizeWrapper>
        <ShowIf condition={method !== "CASH"}>
          <TextField
            placeholder="Transaction number"
            label="Reference"
            isOptional
            maxLength={100}
            value={reference}
            onChange={onReference}
            hint="The transaction number from the payment."
          />
        </ShowIf>
      </SmoothResizeWrapper>
    </div>
  );
}
