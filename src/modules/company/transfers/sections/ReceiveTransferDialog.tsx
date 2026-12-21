import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { checkReceiveDraft, emptyReceiveDraft, getMissing, toCount } from "../transfers-calc";
import type { TReceiveDraft, TReceiveInput, TTransfer } from "../transfers.types";

type TReceiveTransferDialogProps = {
  // The transfer being received, or null when the dialog is closed.
  transfer: TTransfer | null;
  saving: boolean;
  serverError: string;
  onSave: (transfer: TTransfer, input: TReceiveInput) => void;
  onClose: () => void;
};

export function ReceiveTransferDialog(props: TReceiveTransferDialogProps) {
  const { transfer, saving, serverError, onSave, onClose } = props;

  return (
    <Dialog open={transfer !== null} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-2xl">
        {transfer && (
          <>
            <DialogHeader>
              <DialogTitle>Receive {transfer.transferNumber}</DialogTitle>
              <DialogDescription>
                Count the goods at {transfer.toWarehouse.name}. Good pieces are added to the
                warehouse and damaged pieces go to quarantine. Pieces you do not count are missing:
                a difference both managers see.
              </DialogDescription>
            </DialogHeader>
            <ReceiveForm
              transfer={transfer}
              saving={saving}
              serverError={serverError}
              onSave={onSave}
              onCancel={onClose}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

type TReceiveFormProps = {
  transfer: TTransfer;
  saving: boolean;
  serverError: string;
  onSave: (transfer: TTransfer, input: TReceiveInput) => void;
  onCancel: () => void;
};

function ReceiveForm(props: TReceiveFormProps) {
  const { transfer, saving, serverError, onSave, onCancel } = props;
  const [drafts, setDrafts] = useState<Record<string, TReceiveDraft>>(() =>
    Object.fromEntries(transfer.items.map((item) => [item.id, emptyReceiveDraft(item)])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setField = (itemId: string, field: keyof TReceiveDraft, value: string) =>
    setDrafts((current) => ({ ...current, [itemId]: { ...current[itemId], [field]: value } }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    for (const item of transfer.items) {
      const message = checkReceiveDraft(item, drafts[item.id]);
      if (message) next[item.id] = message;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave(transfer, {
      lines: transfer.items.map((item) => ({
        transferItemId: item.id,
        quantityGood: toCount(drafts[item.id].good),
        quantityDamaged: toCount(drafts[item.id].damaged),
      })),
    });
  };

  const difference = transfer.items.reduce((sum, item) => {
    const draft = drafts[item.id];
    return sum + Math.max(toCount(draft.damaged), 0) + Math.max(getMissing(item, draft), 0);
  }, 0);

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {transfer.items.map((item) => {
        const draft = drafts[item.id];
        const idBase = `receive-${item.id}`;
        return (
          <fieldset
            key={item.id}
            className="flex flex-col gap-3 rounded-md border border-hairline p-3"
          >
            <legend className="px-1 text-title-sm">
              {item.product.name} · {item.quantitySent} sent
            </legend>
            <div className="grid gap-3 sm:grid-cols-3">
              <Count
                id={`${idBase}-good`}
                label="Good"
                value={draft.good}
                onChange={(v) => setField(item.id, "good", v)}
              />
              <Count
                id={`${idBase}-damaged`}
                label="Damaged"
                value={draft.damaged}
                onChange={(v) => setField(item.id, "damaged", v)}
              />
              <div className="flex flex-col gap-1">
                <Label htmlFor={`${idBase}-missing`}>Missing</Label>
                <Input
                  id={`${idBase}-missing`}
                  value={Math.max(getMissing(item, draft), 0)}
                  readOnly
                  aria-describedby={`${idBase}-hint`}
                />
                <span id={`${idBase}-hint`} className="text-body-sm text-muted">
                  Sent minus good and damaged
                </span>
              </div>
            </div>
            <FieldError>{errors[item.id]}</FieldError>
          </fieldset>
        );
      })}
      <p className="text-body-sm text-muted" aria-live="polite">
        {difference === 0
          ? "Everything arrived: the transfer will be Received."
          : `${difference} pieces differ: the transfer will be Received with a difference and the owner is told.`}
      </p>
      <FieldError>{serverError}</FieldError>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Confirm receipt
        </Button>
      </DialogFooter>
    </form>
  );
}

type TCountProps = { id: string; label: string; value: string; onChange: (value: string) => void };

function Count(props: TCountProps) {
  const { id, label, value, onChange } = props;

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        inputMode="numeric"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
