import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { isApiError } from "@/lib/apiError";
import { compareMoney, formatMoney, multiplyMoney, addMoney } from "@/lib/money";
import type { TSalesOrderItem } from "@/modules/company/sales-orders/sales-orders.types";
import { paymentMethodOptions, returnReasonLabels } from "../dispatch-status";
import {
  returnReasons,
  type TCompleteDeliveryValues,
  type TDelivery,
  type TReturnReason,
} from "../dispatch.types";
import { useCompleteDelivery, useOverrideDelivery } from "../services/dispatch.service.hooks";

type TCompleteFormProps = {
  delivery: TDelivery;
  items: TSalesOrderItem[];
  canManage: boolean;
  locked: boolean;
  onFailed: () => void;
};

type TLineDraft = { accepted: string; reason: TReturnReason | "" };

export function CompleteForm(props: TCompleteFormProps) {
  const { delivery, items, canManage, locked, onFailed } = props;
  const complete = useCompleteDelivery(delivery.id);
  const override = useOverrideDelivery(delivery.id);
  const [code, setCode] = useState("");
  const [lines, setLines] = useState<Record<string, TLineDraft>>(() =>
    Object.fromEntries(
      items.map((item) => [
        item.id,
        { accepted: String(item.quantityOrdered), reason: "" as const },
      ]),
    ),
  );
  const [paid, setPaid] = useState("");
  const [method, setMethod] = useState("CASH");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  // One key per submit of this form: a retry after a timeout must not charge the shop twice.
  const [idempotencyKey] = useState(() => crypto.randomUUID());

  // After five wrong codes only a manager can finish the delivery, and they must write a reason.
  const needsOverride = locked && canManage;
  const accepted = items.map((item) => ({
    item,
    quantity: Math.max(0, Math.min(item.quantityOrdered, Number(lines[item.id]?.accepted) || 0)),
  }));
  const acceptedValue = addMoney(
    "0.00",
    ...accepted.map(({ item, quantity }) => multiplyMoney(item.unitSellingPrice, quantity)),
  );
  const hasReturn = accepted.some(({ item, quantity }) => quantity < item.quantityOrdered);

  const setLine = (id: string, changes: Partial<TLineDraft>) =>
    setLines((current) => ({ ...current, [id]: { ...current[id], ...changes } }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!needsOverride && !/^\d{6}$/.test(code.trim()))
      next.code = "The delivery code has 6 digits.";
    for (const item of items) {
      const draft = lines[item.id];
      const value = Number(draft.accepted);
      if (!Number.isInteger(value) || value < 0 || value > item.quantityOrdered) {
        next[`line-${item.id}`] = `Between 0 and ${item.quantityOrdered}.`;
      } else if (value < item.quantityOrdered && !draft.reason) {
        next[`line-${item.id}`] = "Choose why pieces came back.";
      }
    }
    if (paid && !(Number(paid) >= 0)) next.paid = "Enter how much the shop paid, 0 or more.";
    else if (paid && compareMoney(Number(paid).toFixed(2), acceptedValue) === 1) {
      next.paid = `The shop owes ${formatMoney(acceptedValue)} for the accepted pieces.`;
    }
    if (needsOverride && note.trim().length < 5) next.note = "Write why the code was not used.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const lineValues = items.map((item) => {
      const draft = lines[item.id];
      return {
        salesOrderItemId: item.id,
        quantityAccepted: Number(draft.accepted),
        ...(draft.reason ? { returnReason: draft.reason } : {}),
      };
    });
    const onSuccess = () => toast.success(`${delivery.salesOrder.soNumber} delivered`);
    const onError = (error: Error) => {
      if (isApiError(error) && error.code === "WRONG_CODE") {
        setErrors({ code: "Wrong code. Check the code and try again." });
        return;
      }
      if (isApiError(error) && error.code === "CODE_LOCKED") {
        setErrors({ code: "Too many wrong codes. Only a manager can finish this delivery." });
        return;
      }
      toast.error(error.message);
    };

    if (needsOverride) {
      override.mutate({ reason: note.trim(), lines: lineValues }, { onSuccess, onError });
      return;
    }
    const values: TCompleteDeliveryValues = {
      code: code.trim(),
      lines: lineValues,
      ...(paid && Number(paid) > 0
        ? {
            payment: {
              amount: Number(paid).toFixed(2),
              method,
              reference: reference.trim() || null,
            },
          }
        : {}),
    };
    complete.mutate({ values, idempotencyKey }, { onSuccess, onError });
  };

  if (locked && !canManage) {
    return (
      <p role="alert" className="text-body-sm text-error-strong">
        Five wrong codes were entered. Ask a manager to finish this delivery.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
      {needsOverride ? (
        <p role="alert" className="text-body-sm text-error-strong">
          Five wrong codes were entered. You can finish this delivery as a manager with a reason.
        </p>
      ) : (
        <div className="flex flex-col gap-1">
          <Label htmlFor={`code-${delivery.id}`}>Delivery code from the shop</Label>
          <Input
            id={`code-${delivery.id}`}
            inputMode="numeric"
            maxLength={6}
            value={code}
            aria-invalid={errors.code ? true : undefined}
            onChange={(event) => setCode(event.target.value)}
          />
          <FieldError>{errors.code}</FieldError>
          <span className="text-body-sm text-muted">
            {delivery.codeTriesLeft} {delivery.codeTriesLeft === 1 ? "try" : "tries"} left.
          </span>
        </div>
      )}
      <fieldset className="flex flex-col gap-2">
        <legend className="text-title-sm">Pieces the shop accepted</legend>
        {items.map((item) => {
          const draft = lines[item.id];
          const short = Number(draft.accepted) < item.quantityOrdered;
          return (
            <div
              key={item.id}
              className="grid gap-2 rounded-md border border-hairline p-2 sm:grid-cols-[1fr_5rem_9rem] sm:items-center"
            >
              <span className="text-body-sm">
                {item.product.name} · ordered {item.quantityOrdered}
              </span>
              <Input
                aria-label={`Accepted ${item.product.name}`}
                inputMode="numeric"
                value={draft.accepted}
                aria-invalid={errors[`line-${item.id}`] ? true : undefined}
                onChange={(event) => setLine(item.id, { accepted: event.target.value })}
              />
              {short ? (
                <Select
                  aria-label={`Return reason ${item.product.name}`}
                  value={draft.reason}
                  onChange={(event) =>
                    setLine(item.id, { reason: event.target.value as TReturnReason })
                  }
                >
                  <option value="">Why back?</option>
                  {returnReasons.map((reason) => (
                    <option key={reason} value={reason}>
                      {returnReasonLabels[reason]}
                    </option>
                  ))}
                </Select>
              ) : (
                <span />
              )}
              {errors[`line-${item.id}`] && (
                <div className="sm:col-span-3">
                  <FieldError>{errors[`line-${item.id}`]}</FieldError>
                </div>
              )}
            </div>
          );
        })}
      </fieldset>
      {!needsOverride && (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <Label htmlFor={`paid-${delivery.id}`}>Paid now (BDT)</Label>
            <Input
              id={`paid-${delivery.id}`}
              inputMode="decimal"
              value={paid}
              aria-invalid={errors.paid ? true : undefined}
              onChange={(event) => setPaid(event.target.value)}
            />
            <FieldError>{errors.paid}</FieldError>
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor={`method-${delivery.id}`}>Paid by</Label>
            <Select
              id={`method-${delivery.id}`}
              value={method}
              onChange={(event) => setMethod(event.target.value)}
            >
              {paymentMethodOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor={`ref-${delivery.id}`}>Reference</Label>
            <Input
              id={`ref-${delivery.id}`}
              value={reference}
              onChange={(event) => setReference(event.target.value)}
            />
          </div>
        </div>
      )}
      {needsOverride && (
        <div className="flex flex-col gap-1">
          <Label htmlFor={`note-${delivery.id}`}>Reason</Label>
          <Input
            id={`note-${delivery.id}`}
            value={note}
            placeholder="Why the code was not used"
            aria-invalid={errors.note ? true : undefined}
            onChange={(event) => setNote(event.target.value)}
          />
          <FieldError>{errors.note}</FieldError>
        </div>
      )}
      <p className="text-body-sm text-muted">
        The shop pays for {formatMoney(acceptedValue)}
        {hasReturn && " (returned pieces go to quarantine first)"}. Whatever is not paid is added to
        its due.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={complete.isPending || override.isPending}>
          {needsOverride ? "Finish as manager" : "Complete delivery"}
        </Button>
        <Button variant="secondary" onClick={onFailed}>
          Delivery failed
        </Button>
      </div>
    </form>
  );
}
