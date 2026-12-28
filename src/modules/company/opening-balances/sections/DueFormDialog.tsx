import { type FormEvent, useState } from "react";
import { TextField } from "@/components/TextField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { checkDue, toMoney } from "../opening-balances-form";
import type { TDueDraft, TFormErrors, TOpeningDue, TOpeningParty } from "../opening-balances.types";
import { SelectField } from "./SelectField";

type TDueFormDialogProps = {
  open: boolean;
  partyLabel: "shop" | "supplier";
  // Only names that are not in the list yet: each shop or supplier has one opening amount.
  parties: TOpeningParty[];
  onSave: (due: TOpeningDue) => void;
  onClose: () => void;
};

export function DueFormDialog(props: TDueFormDialogProps) {
  const { open, partyLabel, parties, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {partyLabel === "shop" ? "Add what a shop owes" : "Add what you owe a supplier"}
          </DialogTitle>
          <DialogDescription>
            Enter the total of all old unpaid orders as one amount.
          </DialogDescription>
        </DialogHeader>
        <DueForm partyLabel={partyLabel} parties={parties} onSave={onSave} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TDueFormProps = Pick<TDueFormDialogProps, "partyLabel" | "parties" | "onSave"> & {
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function DueForm(props: TDueFormProps) {
  const { partyLabel, parties, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDueDraft>({ partyId: "", amount: "" });
  const [errors, setErrors] = useState<TFormErrors<TDueDraft>>({});

  const setField = (name: keyof TDueDraft, value: string) =>
    setDraft((current) => ({ ...current, [name]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = checkDue(draft);
    const party = parties.find((item) => item.id === draft.partyId);
    setErrors(next);
    if (Object.keys(next).length > 0 || !party) return;
    onSave({
      id: crypto.randomUUID(),
      state: "draft",
      partyId: party.id,
      partyName: party.name,
      amount: toMoney(draft.amount),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <SelectField
        id="due-party"
        label={partyLabel === "shop" ? "Shop" : "Supplier"}
        value={draft.partyId}
        error={errors.partyId}
        placeholder={`Choose a ${partyLabel}`}
        options={parties.map((party) => ({ value: party.id, label: party.name }))}
        onChange={(value) => setField("partyId", value)}
      />
      <TextField
        idPrefix="due"
        name="amount"
        placeholder="5000"
        type="number"
        label="Amount in BDT"
        value={draft.amount}
        error={errors.amount}
        onChange={setField}
      />
      <DialogFooter>
        <BaseButton variant="secondary" onClick={onCancel}>
          Cancel
        </BaseButton>
        <BaseButton type="submit">Add to the list</BaseButton>
      </DialogFooter>
    </form>
  );
}
