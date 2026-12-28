"use client";

import { ScanBarcode } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CameraScanner } from "@/modules/company/scanner/sections/CameraScanner";

type TScanFieldProps = {
  label: string;
  inlineCamera?: boolean;
  error?: string;
  hint?: string;
  onCode: (code: string) => void;
};

// A hand scanner types into the field and presses Enter; the camera and typing give the same code.
export function ScanField(props: TScanFieldProps) {
  const { label, error, hint, onCode, inlineCamera } = props;
  const [typed, setTyped] = useState("");
  // The camera restarts when its callback changes, so it gets one that never does.
  const latest = useRef(onCode);
  useEffect(() => {
    latest.current = onCode;
  });
  const send = useCallback((code: string) => {
    if (!code.trim()) return;
    setTyped("");
    latest.current(code.trim());
  }, []);

  return (
    <div className={cn("flex flex-col gap-3", inlineCamera && "xl:flex-row xl:items-start")}>
      <form
        className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          send(typed);
        }}
      >
        <TextField
          placeholder="Scan or type the code"
          label={label}
          icon={ScanBarcode}
          value={typed}
          onChange={setTyped}
          error={error}
          hint={hint}
          autoComplete="off"
          className="flex-1"
        />
        <BaseButton type="submit" variant="secondary" size="lg" className="sm:self-start sm:mt-7">
          Check
        </BaseButton>
      </form>
      {/* The "cannot read barcodes" sentence must not squeeze the field beside it. */}
      <div className={cn(inlineCamera && "xl:mt-7 xl:max-w-56 xl:shrink-0")}>
        <CameraScanner onCode={send} />
      </div>
    </div>
  );
}
