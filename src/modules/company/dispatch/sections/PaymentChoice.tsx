import { Banknote, Landmark, Printer, Smartphone } from "lucide-react";
import { TextField } from "@/components/form/FormField";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { cn } from "@/lib/cn";
import { compareMoney, formatMoney } from "@/lib/money";
import { paymentMethodLabels } from "../dispatch-status";
import { paymentMethods, type TPaymentMethod } from "../dispatch.types";

export type TQuickAmount = "nothing" | "part" | "all";

const icons = { CASH: Banknote, BKASH: Smartphone, NAGAD: Smartphone, BANK_TRANSFER: Landmark };

type TPaymentChoiceProps = {
  payer: string;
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
  const { payer, method, onMethod, reference, onReference, quick, onQuick, due, paid } = props;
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
  const card =
    "flex min-h-18 cursor-pointer flex-col items-center justify-center gap-1 rounded-md border p-2 text-center";
  const chosen = "border-ink ring-1 ring-ink";
  const other = "border-hairline hover:border-border-strong";

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <Panel className="flex flex-col gap-4 p-4">
        <h2 className="text-title-md font-semibold">{payer} pays with</h2>
        <div role="group" aria-label="Payment method" className="grid grid-cols-4 gap-2">
          {paymentMethods.map((value) => {
            const Icon = icons[value];
            return (
              <button
                key={value}
                type="button"
                aria-pressed={value === method}
                onClick={() => onMethod(value)}
                className={cn(card, value === method ? chosen : other)}
              >
                <Icon className="size-5" aria-hidden="true" />
                <span className="text-caption font-semibold">{paymentMethodLabels[value]}</span>
              </button>
            );
          })}
        </div>
        <SmoothResizeWrapper>
          <ShowIf condition={method !== "CASH"}>
            <TextField
              label="Reference"
              isOptional
              maxLength={100}
              value={reference}
              onChange={onReference}
              hint="The transaction number from the payment."
            />
          </ShowIf>
        </SmoothResizeWrapper>
        <h2 className="text-title-md font-semibold">Quick amounts</h2>
        <div role="group" aria-label="Quick amounts" className="grid grid-cols-3 gap-2">
          {amounts.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={item.value === quick}
              onClick={() => onQuick(item.value)}
              className={cn(card, item.value === quick ? chosen : other)}
            >
              <span className="text-caption font-semibold">{item.title}</span>
              <span className="text-caption-sm text-muted">{item.note}</span>
            </button>
          ))}
        </div>
      </Panel>
      <Panel className="flex flex-col gap-3 p-4">
        <h2 className="text-title-sm font-semibold">{payer} can keep a copy</h2>
        <BaseButton variant="secondary" onClick={() => window.print()}>
          <Printer aria-hidden="true" />
          Print
        </BaseButton>
      </Panel>
    </div>
  );
}
