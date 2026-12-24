"use client";

import { useState } from "react";
import { toast } from "sonner";
import { isApiError, toFieldErrors } from "@/lib/apiError";

// Keeps the field messages the backend sends back (422), so the form can show them under the
// fields. Any other failure is a toast and the form stays open.
export function useSupplierFormErrors() {
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});

  const handleError = (error: unknown) => {
    const fields = toFieldErrors(error);
    if (isApiError(error) && Object.keys(fields).length > 0) {
      setServerErrors(fields);
      return;
    }
    toast.error(error instanceof Error ? error.message : "Could not save the supplier.");
  };

  return { serverErrors, handleError, clearErrors: () => setServerErrors({}) };
}
