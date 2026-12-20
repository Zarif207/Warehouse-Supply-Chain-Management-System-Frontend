import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { isWholeNumberAtLeast } from "@/lib/validation";
import { failureReasons, getAcceptedValue, isLocked, maxWrongCodes } from "../dispatch-status";
import type { TCompleteValues, TDelivery } from "../dispatch.types";
import { DeliveryStatusBadge } from "./DeliveryStatusBadge";

type TOutForDeliveryCardProps = {
  delivery: TDelivery;
  canManage: boolean;
  trackingLink: string;
  onComplete: (delivery: TDelivery, values: TCompleteValues) => void;
  onWrongCode: (id: string) => void;
  onFailed: (delivery: TDelivery, reason: string, backToQuarantine: boolean) => void;
};

export function OutForDeliveryCard(props: TOutForDeliveryCardProps) {
  const { delivery, canManage, trackingLink, onComplete, onWrongCode, onFailed } = props;
  const [mode, setMode] = useState<"complete" | "failed">("complete");

  return (
    <article className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md">{delivery.orderNumber}</h2>
        <DeliveryStatusBadge status={delivery.status} />
      </div>
      <div className="flex flex-col text-body-sm">
        <span className="text-title-sm">{delivery.shopName}</span>
        <span className="text-muted">{delivery.address}</span>
        <span className="text-muted">
          {formatCount(delivery.units)} units · {formatBdt(delivery.total)} · delivery by{" "}
          {delivery.assignedTo}
        </span>
      </div>
      {canManage && !delivery.shopEmail && (
        <div className="rounded-md border border-hairline bg-surface-soft p-3 text-body-sm">
          <p>No email saved for this shop. Send these by phone message:</p>
          <p className="break-all">Link: {trackingLink}</p>
          <p>Code: {delivery.deliveryCode}</p>
        </div>
      )}
      {mode === "complete" ? (
        <CompleteForm
          delivery={delivery}
          canManage={canManage}
          onComplete={onComplete}
          onWrongCode={onWrongCode}
          onFailed={() => setMode("failed")}
        />
      ) : (
        <FailedForm delivery={delivery} onFailed={onFailed} onBack={() => setMode("complete")} />
      )}
    </article>
  );
}

type TCompleteFormProps = {
  delivery: TDelivery;
  canManage: boolean;
  onComplete: (delivery: TDelivery, values: TCompleteValues) => void;
  onWrongCode: (id: string) => void;
  onFailed: () => void;
};

function CompleteForm(props: TCompleteFormProps) {
  const { delivery, canManage, onComplete, onWrongCode, onFailed } = props;
  const [code, setCode] = useState("");
  const [paid, setPaid] = useState("");
  const [returned, setReturned] = useState("0");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const locked = isLocked(delivery);
  // After five wrong codes only a manager can finish the delivery, and they must write a reason.
  const needsOverride = locked && canManage;
  const returnedCount = isWholeNumberAtLeast(returned, 0) ? Number(returned) : 0;
  const acceptedValue = getAcceptedValue(delivery, Math.min(returnedCount, delivery.units));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!needsOverride && !/^\d{6}$/.test(code.trim()))
      next.code = "The delivery code has 6 digits.";
    if (!isWholeNumberAtLeast(paid, 0)) next.paid = "Enter how much the shop paid, 0 or more.";
    else if (Number(paid) > acceptedValue)
      next.paid = `The shop owes ${formatBdt(acceptedValue)} for the accepted pieces.`;
    if (!isWholeNumberAtLeast(returned, 0) || Number(returned) > delivery.units) {
      next.returned = `Returned pieces must be between 0 and ${delivery.units}.`;
    }
    if ((needsOverride || returnedCount > 0) && reason.trim().length < 5) {
      next.reason = needsOverride
        ? "Write why the code was not used."
        : "Write why the pieces were returned.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    if (!needsOverride && code.trim() !== delivery.deliveryCode) {
      onWrongCode(delivery.id);
      const left = maxWrongCodes - delivery.wrongCodes - 1;
      setErrors({
        code:
          left > 0
            ? `Wrong code. ${left} ${left === 1 ? "try" : "tries"} left before only a manager can finish this delivery.`
            : "Wrong code. Five tries are used, so only a manager can finish this delivery.",
      });
      return;
    }
    onComplete(delivery, {
      code: code.trim(),
      paid: Number(paid),
      returnedUnits: Number(returned),
      reason: reason.trim(),
    });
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
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor={`returned-${delivery.id}`}>Pieces sent back</Label>
          <Input
            id={`returned-${delivery.id}`}
            inputMode="numeric"
            value={returned}
            aria-invalid={errors.returned ? true : undefined}
            onChange={(event) => setReturned(event.target.value)}
          />
          <FieldError>{errors.returned}</FieldError>
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor={`paid-${delivery.id}`}>Paid now (BDT)</Label>
          <Input
            id={`paid-${delivery.id}`}
            inputMode="numeric"
            value={paid}
            aria-invalid={errors.paid ? true : undefined}
            onChange={(event) => setPaid(event.target.value)}
          />
          <FieldError>{errors.paid}</FieldError>
        </div>
      </div>
      {(needsOverride || returnedCount > 0) && (
        <div className="flex flex-col gap-1">
          <Label htmlFor={`reason-${delivery.id}`}>
            {needsOverride ? "Reason" : "Reason for the returned pieces"}
          </Label>
          <Input
            id={`reason-${delivery.id}`}
            value={reason}
            placeholder={
              needsOverride
                ? "Why the code was not used"
                : "Damaged, not wanted, wrong product or expired"
            }
            aria-invalid={errors.reason ? true : undefined}
            onChange={(event) => setReason(event.target.value)}
          />
          <FieldError>{errors.reason}</FieldError>
        </div>
      )}
      <p className="text-body-sm text-muted">
        The shop pays for {formatBdt(acceptedValue)}. Whatever is not paid is added to its due.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button type="submit">{needsOverride ? "Finish as manager" : "Complete delivery"}</Button>
        <Button variant="secondary" onClick={onFailed}>
          Delivery failed
        </Button>
      </div>
    </form>
  );
}

type TFailedFormProps = {
  delivery: TDelivery;
  onFailed: (delivery: TDelivery, reason: string, backToQuarantine: boolean) => void;
  onBack: () => void;
};

function FailedForm(props: TFailedFormProps) {
  const { delivery, onFailed, onBack } = props;
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const submit = (backToQuarantine: boolean) => {
    if (!reason) {
      setError("Choose why the delivery failed.");
      return;
    }
    onFailed(delivery, reason, backToQuarantine);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Label htmlFor={`fail-${delivery.id}`}>Why did it fail?</Label>
        <Select
          id={`fail-${delivery.id}`}
          value={reason}
          aria-invalid={error ? true : undefined}
          onChange={(event) => setReason(event.target.value)}
        >
          <option value="">Choose a reason</option>
          {failureReasons.map((entry) => (
            <option key={entry} value={entry}>
              {entry}
            </option>
          ))}
        </Select>
        <FieldError>{error}</FieldError>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => submit(false)}>Try again later</Button>
        <Button variant="secondary" onClick={() => submit(true)}>
          Bring back to quarantine
        </Button>
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
      </div>
    </div>
  );
}
