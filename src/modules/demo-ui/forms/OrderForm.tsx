"use client";

import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Combobox } from "../kit/Combobox";
import { FormField, TextField } from "../kit/FormField";
import { Notice } from "../kit/Notice";
import { suppliers } from "./form.data";

const empty = { supplier: "", pieces: "", date: "", note: "" };
type TValues = typeof empty;

export function OrderForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(empty);
  const [isTried, setIsTried] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const errors = isTried ? getErrors(values) : {};
  const errorCount = Object.keys(errors).length;
  const set = (name: keyof TValues) => (value: string) =>
    setValues((current) => ({ ...current, [name]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setIsTried(true);
    if (Object.keys(getErrors(values)).length > 0) {
      // After React has marked the fields.
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]:not([aria-hidden="true"])')
          ?.focus(),
      );
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsTried(false);
      setValues(empty);
      toast.success("Draft saved", { description: "PO-2049 is ready to send." });
    }, 900);
  };

  return (
    <form ref={formRef} noValidate onSubmit={submit} className="flex max-w-2xl flex-col gap-6">
      <ShowIf condition={errorCount > 1}>
        <Notice tone="error" title={`${errorCount} fields need your attention`} />
      </ShowIf>
      <FormField label="Supplier" error={errors.supplier}>
        {(field) => (
          <Combobox
            {...field}
            options={suppliers}
            values={values.supplier ? [values.supplier] : []}
            onChange={([supplier = ""]) => set("supplier")(supplier)}
            placeholder="Type a name"
          />
        )}
      </FormField>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          label="Pieces"
          help="One carton is 24 pieces."
          inputMode="numeric"
          autoComplete="off"
          value={values.pieces}
          error={errors.pieces}
          onChange={(event) => set("pieces")(event.target.value)}
        />
        <FormField label="Needed by" help="The supplier confirms it." error={errors.date}>
          {(field) => (
            <Input
              {...field}
              type="date"
              min="2026-12-26"
              value={values.date}
              onChange={(event) => set("date")(event.target.value)}
            />
          )}
        </FormField>
      </div>
      <FormField label="Note for the supplier" isOptional>
        {(field) => (
          <Textarea
            {...field}
            value={values.note}
            onChange={(event) => set("note")(event.target.value)}
          />
        )}
      </FormField>
      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        <BaseButton
          variant="soft"
          onClick={() => {
            setValues(empty);
            setIsTried(false);
          }}
        >
          Clear
        </BaseButton>
        <BaseButton type="submit" isLoading={isSaving}>
          Save draft
        </BaseButton>
      </div>
    </form>
  );
}

function getErrors(values: TValues) {
  const errors: Partial<Record<keyof TValues, string>> = {};
  if (!values.supplier) errors.supplier = "Choose a supplier from the list.";
  if (!/^[1-9]\d*$/.test(values.pieces)) {
    errors.pieces = "Enter a whole number, for example 240.";
  }
  if (!values.date) errors.date = "Choose the day you need the goods.";
  return errors;
}
