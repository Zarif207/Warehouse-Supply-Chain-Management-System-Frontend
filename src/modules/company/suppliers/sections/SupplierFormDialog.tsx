import { type FormEvent, useState } from "react";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { isEmail, isPhone, isWholeNumberAtLeast } from "@/lib/validation";
import type { TSupplier, TSupplierFormValues } from "../suppliers.types";

type TSupplierFormDialogProps = {
  open: boolean;
  // The supplier being edited, or null when adding a new one.
  supplier: TSupplier | null;
  saving: boolean;
  // Field messages from the backend (422), keyed like the form fields.
  serverErrors: Record<string, string>;
  onSave: (values: TSupplierFormValues) => void;
  onClose: () => void;
};

export function SupplierFormDialog(props: TSupplierFormDialogProps) {
  const { open, supplier, saving, serverErrors, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{supplier ? "Edit supplier" : "Add supplier"}</DialogTitle>
          <DialogDescription>
            A supplier who does not log in is called by phone, and you record the answer on the
            order.
          </DialogDescription>
        </DialogHeader>
        <SupplierForm
          supplier={supplier}
          saving={saving}
          serverErrors={serverErrors}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

// The number fields are typed as text, then checked and turned into numbers on save.
type TDraft = Omit<TSupplierFormValues, "leadTimeDays" | "paymentTermsDays"> & {
  leadTimeDays: string;
  paymentTermsDays: string;
};
type TErrors = Partial<Record<keyof TDraft, string>>;

type TSupplierFormProps = {
  supplier: TSupplier | null;
  saving: boolean;
  serverErrors: Record<string, string>;
  onSave: (values: TSupplierFormValues) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function SupplierForm(props: TSupplierFormProps) {
  const { supplier, saving, serverErrors, onSave, onCancel } = props;
  const [draft, setDraft] = useState<TDraft>(() => toDraft(supplier));
  const [errors, setErrors] = useState<TErrors>({});

  const setField = (field: keyof TDraft, value: string) =>
    setDraft((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave({
      name: draft.name.trim(),
      contactPerson: draft.contactPerson.trim(),
      phone: draft.phone.trim(),
      email: draft.email.trim(),
      address: draft.address.trim(),
      leadTimeDays: Number(draft.leadTimeDays),
      paymentTermsDays: Number(draft.paymentTermsDays),
    });
  };

  const text = (name: keyof TDraft) => draft[name];
  const fieldError = (name: keyof TDraft) => errors[name] ?? serverErrors[name];

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        idPrefix="supplier"
        name="name"
        placeholder="Fresh Foods Ltd"
        label="Business name"
        value={text("name")}
        error={fieldError("name")}
        onChange={setField}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="supplier"
          name="contactPerson"
          placeholder="Rahim Uddin"
          label="Contact person"
          value={text("contactPerson")}
          error={fieldError("contactPerson")}
          onChange={setField}
        />
        <TextField
          idPrefix="supplier"
          name="phone"
          placeholder="01700000001"
          type="tel"
          label="Phone"
          value={text("phone")}
          error={fieldError("phone")}
          onChange={setField}
        />
      </div>
      <TextField
        idPrefix="supplier"
        name="email"
        placeholder="orders@example.com"
        type="email"
        label="Email"
        value={text("email")}
        error={fieldError("email")}
        hint="Needed to invite the supplier to the portal. Otherwise optional."
        onChange={setField}
      />
      <TextField
        idPrefix="supplier"
        name="address"
        placeholder="Tejgaon, Dhaka"
        label="Address (optional)"
        value={text("address")}
        error={fieldError("address")}
        onChange={setField}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="supplier"
          name="leadTimeDays"
          placeholder="3"
          type="number"
          label="Delivery days"
          value={text("leadTimeDays")}
          error={fieldError("leadTimeDays")}
          hint="Used by the reorder planner."
          onChange={setField}
        />
        <TextField
          idPrefix="supplier"
          name="paymentTermsDays"
          type="number"
          label="Payment days"
          value={text("paymentTermsDays")}
          error={fieldError("paymentTermsDays")}
          onChange={setField}
        />
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {supplier ? "Save changes" : "Add supplier"}
        </Button>
      </DialogFooter>
    </form>
  );
}

function toDraft(supplier: TSupplier | null): TDraft {
  return {
    name: supplier?.name ?? "",
    contactPerson: supplier?.contactPerson ?? "",
    phone: supplier?.phone ?? "",
    email: supplier?.email ?? "",
    address: supplier?.address ?? "",
    leadTimeDays: String(supplier?.leadTimeDays ?? 7),
    paymentTermsDays: String(supplier?.paymentTermsDays ?? 15),
  };
}

function validate(draft: TDraft) {
  const errors: TErrors = {};
  if (!draft.name.trim()) errors.name = "Enter the business name.";
  if (!draft.contactPerson.trim()) errors.contactPerson = "Enter a contact person.";
  if (!isPhone(draft.phone)) errors.phone = "Enter a valid phone number.";
  if (draft.email.trim() && !isEmail(draft.email)) errors.email = "Enter a valid email address.";
  if (!isWholeNumberAtLeast(draft.leadTimeDays, 0)) errors.leadTimeDays = "Enter days, 0 or more.";
  if (!isWholeNumberAtLeast(draft.paymentTermsDays, 0)) {
    errors.paymentTermsDays = "Enter days, 0 or more.";
  }
  return errors;
}
