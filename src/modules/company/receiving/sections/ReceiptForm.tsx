"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { emptyDraft, summarizeReceipt, validateLine } from "../receiving-calc";
import type { TArrival, TLineDraft, TLineErrors } from "../receiving.types";
import { QualityCheckTable } from "./QualityCheckTable";
import { ReceiptResult } from "./ReceiptResult";

type TReceiptFormProps = {
  arrival: TArrival;
  onConfirm: (arrival: TArrival, drafts: Record<string, TLineDraft>) => void;
};

const checks = [
  "Packaging intact",
  "Labels match the order",
  "Expiry more than 60 days away",
  "Seal and temperature checked",
];

// The form is keyed by the arrival, so it starts fresh for each delivery.
export function ReceiptForm(props: TReceiptFormProps) {
  const { arrival, onConfirm } = props;
  const [drafts, setDrafts] = useState<Record<string, TLineDraft>>(() =>
    Object.fromEntries(arrival.lines.map((line) => [line.id, emptyDraft(line)])),
  );
  const [errors, setErrors] = useState<Record<string, TLineErrors>>({});
  const [note, setNote] = useState("");
  const [noteError, setNoteError] = useState("");
  const [formError, setFormError] = useState("");
  const [ticked, setTicked] = useState<string[]>([]);

  const summary = summarizeReceipt(arrival, drafts);

  const handleChange = (lineId: string, field: keyof TLineDraft, value: string) => {
    setDrafts((current) => ({ ...current, [lineId]: { ...current[lineId], [field]: value } }));
  };

  const toggleCheck = (label: string) =>
    setTicked((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    );

  const handleConfirm = () => {
    const today = new Date().toISOString().slice(0, 10);
    const nextErrors: Record<string, TLineErrors> = {};
    for (const line of arrival.lines) {
      const lineErrors = validateLine(line, drafts[line.id], today);
      if (Object.keys(lineErrors).length > 0) nextErrors[line.id] = lineErrors;
    }
    setErrors(nextErrors);

    const hasDamage = summary.damaged > 0;
    setNoteError(hasDamage && !note.trim() ? "Write what happened to the damaged pieces." : "");
    const hasNothing = summary.good + summary.damaged === 0;
    setFormError(hasNothing ? "Enter the good and damaged pieces for at least one product." : "");

    const isInvalid = Object.keys(nextErrors).length > 0 || (hasDamage && !note.trim());
    if (isInvalid || hasNothing) return;
    onConfirm(arrival, drafts);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
      <div className="flex min-w-0 flex-col gap-6">
        <section className="flex flex-col rounded-md border border-hairline bg-canvas">
          <div className="flex flex-col gap-1 p-6 pb-3">
            <h2 className="text-title-md">Quality check</h2>
            <span className="text-body-sm text-muted">
              {arrival.poNumber} · {arrival.supplierName} → {arrival.warehouseName}
            </span>
          </div>
          <QualityCheckTable
            lines={arrival.lines}
            drafts={drafts}
            errors={errors}
            onChange={handleChange}
          />
          <FieldError className="px-6 pb-4">{formError}</FieldError>
          <fieldset className="grid gap-3 border-t border-hairline p-6 sm:grid-cols-2">
            <legend className="sr-only">Checks</legend>
            {checks.map((label) => (
              <div key={label} className="flex items-center gap-3">
                <Checkbox
                  id={`check-${label}`}
                  checked={ticked.includes(label)}
                  onChange={() => toggleCheck(label)}
                />
                <Label htmlFor={`check-${label}`} className="text-body-md text-ink">
                  {label}
                </Label>
              </div>
            ))}
          </fieldset>
        </section>

        <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
          <h2 className="text-title-md">Damage report</h2>
          <div className="flex flex-col gap-1">
            <Label htmlFor="receipt-note">What happened</Label>
            <Textarea
              id="receipt-note"
              value={note}
              placeholder={
                summary.damaged > 0
                  ? "For example: 4 cases crushed at the corner, bottles leaking"
                  : "Only needed when pieces are damaged."
              }
              aria-invalid={noteError ? true : undefined}
              onChange={(event) => setNote(event.target.value)}
            />
            <FieldError>{noteError}</FieldError>
          </div>
        </section>
      </div>

      <ReceiptResult arrival={arrival} summary={summary} onConfirm={handleConfirm} />
    </div>
  );
}
