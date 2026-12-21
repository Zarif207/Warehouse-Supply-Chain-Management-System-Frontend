import { type FormEvent, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import {
  fromAccessDraft,
  toAccessDraft,
  validateAccess,
  type TAccessDraft,
  type TAccessErrors,
} from "../employee-access";
import type { TAccess, TMember } from "../employees.types";
import type { TWarehouse } from "@/modules/company/warehouses/warehouses.types";
import { AccessFields } from "./AccessFields";

type TMemberAccessDialogProps = {
  // The employee being edited, or null when closed.
  employee: TMember | null;
  warehouses: Pick<TWarehouse, "id" | "name">[];
  onSave: (employee: TMember, access: TAccess) => void;
  isSaving: boolean;
  onClose: () => void;
};

export function EmployeeAccessDialog(props: TMemberAccessDialogProps) {
  const { employee, warehouses, onSave, isSaving, onClose } = props;

  return (
    <Dialog open={employee !== null} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-h-[90svh] max-w-xl overflow-y-auto">
        {employee && (
          <>
            <DialogHeader>
              <DialogTitle>{employee.name}</DialogTitle>
              <DialogDescription>{employee.email}</DialogDescription>
            </DialogHeader>
            <dl className="grid grid-cols-2 gap-3 text-body-sm">
              <div className="rounded-sm bg-surface-soft p-3">
                <dt className="text-caption text-muted">Status</dt>
                <dd>
                  <Badge variant={employee.status === "ACTIVE" ? "neutral" : "outline"}>
                    {employee.status === "ACTIVE" ? "Active" : "Invitation sent"}
                  </Badge>
                </dd>
              </div>
              <div className="rounded-sm bg-surface-soft p-3">
                <dt className="text-caption text-muted">Open tasks</dt>
                <dd className="text-title-sm">{formatCount(employee.openTasks)}</dd>
              </div>
              <div className="col-span-2 rounded-sm bg-surface-soft p-3">
                <dt className="text-caption text-muted">Collected money not handed in</dt>
                <dd className="text-title-sm">{formatMoney(employee.uncollectedCash)}</dd>
              </div>
            </dl>
            <AccessForm
              employee={employee}
              warehouses={warehouses}
              onSave={onSave}
              isSaving={isSaving}
              onCancel={onClose}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

type TAccessFormProps = {
  employee: TMember;
  warehouses: Pick<TWarehouse, "id" | "name">[];
  onSave: (employee: TMember, access: TAccess) => void;
  isSaving: boolean;
  onCancel: () => void;
};

// Mounted inside the dialog for one employee, so it starts from that person's access every time.
function AccessForm(props: TAccessFormProps) {
  const { employee, warehouses, onSave, isSaving, onCancel } = props;
  const [draft, setDraft] = useState<TAccessDraft>(() => toAccessDraft(employee));
  const [errors, setErrors] = useState<TAccessErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAccess(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave(employee, fromAccessDraft(draft));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <AccessFields
        idPrefix="access"
        draft={draft}
        errors={errors}
        warehouses={warehouses}
        onChange={(patch) => setDraft((current) => ({ ...current, ...patch }))}
      />
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving…" : "Save access"}
        </Button>
      </DialogFooter>
    </form>
  );
}
