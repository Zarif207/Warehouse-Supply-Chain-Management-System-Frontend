import { type ChangeEvent, type FormEvent, useState } from "react";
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
import {
  checkDescription,
  checkScreenshot,
  maxScreenshotMb,
  screenshotAccept,
} from "../help-report";
import type { TReportFormValues } from "../help.types";

type TReportProblemDialogProps = {
  open: boolean;
  page: string;
  companyName: string;
  userName: string;
  onSave: (values: TReportFormValues) => void;
  onClose: () => void;
};

export function ReportProblemDialog(props: TReportProblemDialogProps) {
  const { open, page, companyName, userName, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report a problem</DialogTitle>
          <DialogDescription>
            We answer here and by email. Support sees only this report, not your stock or orders.
          </DialogDescription>
        </DialogHeader>
        <ReportForm
          sentWith={`${companyName}, ${userName}, page ${page} and the time`}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TReportFormProps = {
  sentWith: string;
  onSave: (values: TReportFormValues) => void;
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function ReportForm(props: TReportFormProps) {
  const { sentWith, onSave, onCancel } = props;
  const [description, setDescription] = useState("");
  const [screenshotName, setScreenshotName] = useState("");
  const [errors, setErrors] = useState({ description: "", screenshot: "" });

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const message = file ? checkScreenshot(file) : "";
    // A rejected picture is taken out again, so it can never be sent by mistake.
    if (message) event.target.value = "";
    setScreenshotName(file && !message ? file.name : "");
    setErrors((current) => ({ ...current, screenshot: message }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = checkDescription(description);
    setErrors({ description: message, screenshot: "" });
    if (!message) onSave({ description: description.trim(), screenshotName });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="report-description">What went wrong?</Label>
        <Textarea
          id="report-description"
          value={description}
          maxLength={2000}
          placeholder="What did you do, and what happened?"
          aria-invalid={errors.description ? true : undefined}
          aria-describedby={errors.description ? "report-description-error" : undefined}
          onChange={(event) => setDescription(event.target.value)}
        />
        <FieldError id="report-description-error">{errors.description}</FieldError>
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="report-screenshot">Screenshot (optional, up to {maxScreenshotMb} MB)</Label>
        <input
          id="report-screenshot"
          type="file"
          accept={screenshotAccept}
          className="w-full text-body-sm file:mr-3 file:h-10 file:rounded-sm file:border file:border-ink file:bg-canvas file:px-4 file:text-caption"
          aria-invalid={errors.screenshot ? true : undefined}
          aria-describedby={errors.screenshot ? "report-screenshot-error" : undefined}
          onChange={handleFile}
        />
        <FieldError id="report-screenshot-error">{errors.screenshot}</FieldError>
      </div>
      <p className="text-caption-sm text-muted">Sent with the report: {sentWith}.</p>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Send report</Button>
      </DialogFooter>
    </form>
  );
}
