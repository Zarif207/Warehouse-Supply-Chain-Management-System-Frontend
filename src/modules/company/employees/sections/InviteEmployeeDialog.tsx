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
import { isEmail } from "@/lib/validation";
import {
  fromAccessDraft,
  toAccessDraft,
  validateAccess,
  type TAccessDraft,
  type TAccessErrors,
} from "../employee-access";
import { invitationValidDays, type TInviteValues } from "../employees.types";
import type { TWarehouse } from "@/modules/company/warehouses/warehouses.types";
import { AccessFields } from "./AccessFields";

type TInviteEmployeeDialogProps = {
  open: boolean;
  warehouses: Pick<TWarehouse, "id" | "name">[];
  existingEmails: string[];
  onInvite: (values: TInviteValues) => void;
  isSaving: boolean;
  onClose: () => void;
};

export function InviteEmployeeDialog(props: TInviteEmployeeDialogProps) {
  const { open, warehouses, existingEmails, onInvite, isSaving, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-h-[90svh] max-w-xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Invite employee</DialogTitle>
          <DialogDescription>
            We send an email invitation. It works for {invitationValidDays} days.
          </DialogDescription>
        </DialogHeader>
        <InviteForm
          warehouses={warehouses}
          existingEmails={existingEmails}
          onInvite={onInvite}
          isSaving={isSaving}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TErrors = TAccessErrors & Partial<Record<"name" | "email", string>>;

type TInviteFormProps = Omit<TInviteEmployeeDialogProps, "open" | "onClose"> & {
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function InviteForm(props: TInviteFormProps) {
  const { warehouses, existingEmails, onInvite, isSaving, onCancel } = props;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [access, setAccess] = useState<TAccessDraft>(() => toAccessDraft());
  const [errors, setErrors] = useState<TErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: TErrors = validateAccess(access);
    if (!name.trim()) nextErrors.name = "Enter the employee's name.";
    if (!isEmail(email)) {
      nextErrors.email = "Enter a valid email address.";
    } else if (
      existingEmails.some((existing) => existing.toLowerCase() === email.trim().toLowerCase())
    ) {
      nextErrors.email = "Someone with this email is already on your team.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onInvite({ ...fromAccessDraft(access), name: name.trim(), email: email.trim() });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="invite"
          name="name"
          placeholder="Sadia Rahman"
          label="Full name"
          value={name}
          error={errors.name}
          onChange={(_, value) => setName(value)}
        />
        <TextField
          idPrefix="invite"
          name="email"
          placeholder="sadia@example.com"
          type="email"
          label="Email"
          value={email}
          error={errors.email}
          onChange={(_, value) => setEmail(value)}
        />
      </div>
      <AccessFields
        idPrefix="invite"
        draft={access}
        errors={errors}
        warehouses={warehouses}
        onChange={(patch) => setAccess((current) => ({ ...current, ...patch }))}
      />
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Sending…" : "Send invitation"}
        </Button>
      </DialogFooter>
    </form>
  );
}
