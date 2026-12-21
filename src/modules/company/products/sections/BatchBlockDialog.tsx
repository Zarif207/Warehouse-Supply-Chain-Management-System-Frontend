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

type TBatchBlockDialogProps = {
  // The batch to block or unblock, or null when the dialog is closed.
  target: { batchId: string; batchNumber: string; blocked: boolean } | null;
  saving: boolean;
  onConfirm: (reason: string) => void;
  onClose: () => void;
};

// `blocked` is the state the batch will have after the action.
export function BatchBlockDialog(props: TBatchBlockDialogProps) {
  const { target, saving, onConfirm, onClose } = props;

  return (
    <Dialog open={target !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        {target && (
          <>
            <DialogHeader>
              <DialogTitle>
                {target.blocked ? "Block" : "Unblock"} batch {target.batchNumber}?
              </DialogTitle>
              <DialogDescription>
                {target.blocked
                  ? "A blocked batch cannot be picked or sold. Its pieces stay on the shelf."
                  : "The batch can be picked and sold again."}
              </DialogDescription>
            </DialogHeader>
            <ReasonForm
              blocked={target.blocked}
              saving={saving}
              onConfirm={onConfirm}
              onCancel={onClose}
            />
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

type TReasonFormProps = {
  blocked: boolean;
  saving: boolean;
  onConfirm: (reason: string) => void;
  onCancel: () => void;
};

// Lives inside the dialog content, so it starts empty every time the dialog opens.
function ReasonForm(props: TReasonFormProps) {
  const { blocked, saving, onConfirm, onCancel } = props;
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reason.trim()) {
      setError("Write the reason. It is saved in the audit record.");
      return;
    }
    onConfirm(reason.trim());
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="batch-reason">Reason</Label>
        <Input
          id="batch-reason"
          value={reason}
          aria-invalid={error ? true : undefined}
          onChange={(event) => setReason(event.target.value)}
        />
        <FieldError>{error}</FieldError>
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {blocked ? "Block batch" : "Unblock batch"}
        </Button>
      </DialogFooter>
    </form>
  );
}
