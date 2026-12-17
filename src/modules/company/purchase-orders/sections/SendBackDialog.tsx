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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type TSendBackDialogProps = {
  open: boolean;
  onSend: (reason: string) => void;
  onClose: () => void;
};

export function SendBackDialog(props: TSendBackDialogProps) {
  const { open, onSend, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Send back to draft</DialogTitle>
          <DialogDescription>
            The manager sees your reason and can change the order before sending it again.
          </DialogDescription>
        </DialogHeader>
        <SendBackForm onSend={onSend} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}

type TSendBackFormProps = {
  onSend: (reason: string) => void;
  onCancel: () => void;
};

function SendBackForm(props: TSendBackFormProps) {
  const { onSend, onCancel } = props;
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reason.trim()) {
      setError("Write a reason so the manager knows what to change.");
      return;
    }
    onSend(reason.trim());
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="po-send-back-reason">Reason</Label>
        <Textarea
          id="po-send-back-reason"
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
        <Button type="submit">Send back</Button>
      </DialogFooter>
    </form>
  );
}
