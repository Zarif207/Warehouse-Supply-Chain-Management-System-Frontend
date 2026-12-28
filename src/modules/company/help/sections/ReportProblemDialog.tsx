import { type FormEvent, useState } from "react";
import { FormError, FormField, TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { isApiError } from "@/lib/apiError";
import { checkDescription, checkSubject } from "../help-report";
import type { TReportFormValues } from "../help.types";

type TReportProblemDialogProps = {
  open: boolean;
  page: string;
  companyName: string;
  userName: string;
  isSending: boolean;
  // The error of the last try, shown in the form; null before the first try.
  error: unknown;
  onSave: (values: TReportFormValues, key: string) => void;
  onClose: () => void;
};

export function ReportProblemDialog(props: TReportProblemDialogProps) {
  const { open, page, companyName, userName, isSending, error, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report a problem</DialogTitle>
          <DialogDescription>Support at StockFlow reads it and answers you here.</DialogDescription>
        </DialogHeader>
        <ReportForm
          sentWith={`${companyName}, ${userName}, page ${page} and the time`}
          isSending={isSending}
          error={error}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TReportFormProps = {
  sentWith: string;
  isSending: boolean;
  error: unknown;
  onSave: (values: TReportFormValues, key: string) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function ReportForm(props: TReportFormProps) {
  const { sentWith, isSending, error, onSave, onCancel } = props;
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({ subject: "", description: "" });
  // One key for this form: a second press while the first is still sending sends one report.
  const [key] = useState(() => crypto.randomUUID());

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = { subject: checkSubject(subject), description: checkDescription(description) };
    setErrors(next);
    if (next.subject || next.description) return;
    onSave({ subject: subject.trim(), description: description.trim() }, key);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        label="What is it about?"
        value={subject}
        maxLength={200}
        placeholder="For example: the pick list stays empty"
        error={errors.subject}
        onChange={setSubject}
      />
      <FormField label="What went wrong?" error={errors.description}>
        {(field) => (
          <Textarea
            {...field}
            value={description}
            maxLength={4000}
            placeholder="What did you do, and what happened?"
            onChange={(event) => setDescription(event.target.value)}
          />
        )}
      </FormField>
      <p className="text-caption-sm text-muted">Sent with: {sentWith}.</p>
      <FormError message={error ? toMessage(error) : ""} />
      <DialogFooter>
        <BaseButton variant="secondary" onClick={onCancel}>
          Cancel
        </BaseButton>
        <BaseButton type="submit" isLoading={isSending}>
          Send report
        </BaseButton>
      </DialogFooter>
    </form>
  );
}

function toMessage(error: unknown) {
  return isApiError(error) ? error.message : "The report was not sent. Try again.";
}
