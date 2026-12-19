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
import { Select } from "@/components/ui/select";
import { checkReceiveDraft, emptyReceiveDraft, toCount } from "../transfers-calc";
import type { TReceiveDraft, TTransfer } from "../transfers.types";

type TReceiveTransferDialogProps = {
  // The transfer being received, or null when the dialog is closed.
  transfer: TTransfer | null;
  shelves: string[];
  onSave: (transfer: TTransfer, drafts: Record<string, TReceiveDraft>) => void;
  onClose: () => void;
};

export function ReceiveTransferDialog(props: TReceiveTransferDialogProps) {
  const { transfer, shelves, onSave, onClose } = props;

  return (
    <Dialog open={transfer !== null} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-2xl">
        {transfer && (
          <>
            <DialogHeader>
              <DialogTitle>Receive {transfer.number}</DialogTitle>
              <DialogDescription>
                Count the goods at {transfer.toWarehouse}. Good pieces go to a shelf and damaged
                pieces go to quarantine. Missing pieces are a difference both managers see.
              </DialogDescription>
            </DialogHeader>
            <ReceiveForm transfer={transfer} shelves={shelves} onSave={onSave} onCancel={onClose} />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

type TReceiveFormProps = {
  transfer: TTransfer;
  shelves: string[];
  onSave: (transfer: TTransfer, drafts: Record<string, TReceiveDraft>) => void;
  onCancel: () => void;
};

function ReceiveForm(props: TReceiveFormProps) {
  const { transfer, shelves, onSave, onCancel } = props;
  const [drafts, setDrafts] = useState<Record<string, TReceiveDraft>>(() =>
    Object.fromEntries(transfer.lines.map((line) => [line.id, emptyReceiveDraft(line, shelves)])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setField = (lineId: string, field: keyof TReceiveDraft, value: string) =>
    setDrafts((current) => ({ ...current, [lineId]: { ...current[lineId], [field]: value } }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    for (const line of transfer.lines) {
      const message = checkReceiveDraft(line, drafts[line.id]);
      if (message) next[line.id] = message;
    }
    setErrors(next);
    if (Object.keys(next).length === 0) onSave(transfer, drafts);
  };

  const difference = transfer.lines.reduce((sum, line) => {
    const draft = drafts[line.id];
    return sum + Math.max(toCount(draft.damaged), 0) + Math.max(toCount(draft.missing), 0);
  }, 0);

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {transfer.lines.map((line) => {
        const draft = drafts[line.id];
        const idBase = `receive-${line.id}`;
        return (
          <fieldset
            key={line.id}
            className="flex flex-col gap-3 rounded-md border border-hairline p-3"
          >
            <legend className="px-1 text-title-sm">
              {line.productName} · {line.quantity} sent
            </legend>
            <div className="grid gap-3 sm:grid-cols-4">
              <Count
                id={`${idBase}-good`}
                label="Good"
                value={draft.good}
                onChange={(v) => setField(line.id, "good", v)}
              />
              <Count
                id={`${idBase}-damaged`}
                label="Damaged"
                value={draft.damaged}
                onChange={(v) => setField(line.id, "damaged", v)}
              />
              <Count
                id={`${idBase}-missing`}
                label="Missing"
                value={draft.missing}
                onChange={(v) => setField(line.id, "missing", v)}
              />
              <div className="flex flex-col gap-1">
                <Label htmlFor={`${idBase}-shelf`}>Shelf</Label>
                <Select
                  id={`${idBase}-shelf`}
                  value={draft.shelf}
                  onChange={(event) => setField(line.id, "shelf", event.target.value)}
                >
                  {shelves.map((shelf) => (
                    <option key={shelf}>{shelf}</option>
                  ))}
                </Select>
              </div>
            </div>
            <FieldError>{errors[line.id]}</FieldError>
          </fieldset>
        );
      })}
      <p className="text-body-sm text-muted" aria-live="polite">
        {difference === 0
          ? "Everything arrived: the transfer will be Received."
          : `${difference} pieces differ: the transfer will be Received with a difference and the owner is told.`}
      </p>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Confirm receipt</Button>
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
