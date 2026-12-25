"use client";

import { useEffect, useState } from "react";
import { isApiError, toFieldErrors } from "@/lib/apiError";

// The typed values of one form with their messages. Values are kept when saving fails.
export function useDraft<TValues extends Record<string, unknown>>(initial: TValues) {
  const [values, setValues] = useState(initial);
  const [start] = useState(() => JSON.stringify(initial));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const isDirty = JSON.stringify(values) !== start;

  const set = <TKey extends keyof TValues & string>(name: TKey, value: TValues[TKey]) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!(name in current)) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setFormError("");
  };

  // 422 goes under each field. A 409 goes under `conflictField` when the form names one, else
  // above the buttons, as does everything without a field.
  const fail = (error: unknown, conflictField?: keyof TValues & string) => {
    const message = isApiError(error) ? error.message : "Something went wrong. Please try again.";
    if (isApiError(error) && error.kind === "validation") {
      const fields = toFieldErrors(error);
      const known = Object.keys(fields).filter((key) => key in values);
      setErrors(fields);
      setFormError(known.length > 0 ? "" : (Object.values(fields)[0] ?? message));
      return;
    }
    if (isApiError(error) && error.kind === "conflict" && conflictField) {
      setErrors({ [conflictField]: message });
      return;
    }
    setFormError(message);
  };

  return { values, set, setValues, errors, setErrors, formError, setFormError, isDirty, fail };
}

// Tells the drawer or modal around a form that closing it would lose typed values.
export function useDirtyGuard(isDirty: boolean, setDirty: (isDirty: boolean) => void) {
  useEffect(() => {
    setDirty(isDirty);
    return () => setDirty(false);
  }, [isDirty, setDirty]);
}
