import { ScanBarcode } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CameraScanner } from "@/modules/company/scanner/sections/CameraScanner";

type TCodeEntryProps = {
  label: string;
  placeholder: string;
  error?: string;
  isLoading?: boolean;
  onCode: (code: string) => void;
};

// A code read by the camera, by a hand scanner (it types and presses Enter) or typed.
export function CodeEntry(props: TCodeEntryProps) {
  const { label, placeholder, error, isLoading, onCode } = props;
  const [code, setCode] = useState("");
  const latest = useRef(onCode);
  useEffect(() => {
    latest.current = onCode;
  });
  // The camera restarts when its callback changes, so it gets one that never does.
  const scanned = useCallback((value: string) => latest.current(value), []);

  return (
    <div className="flex flex-col gap-3">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!code.trim()) return;
          onCode(code.trim());
          setCode("");
        }}
      >
        <TextField
          label={label}
          placeholder={placeholder}
          value={code}
          autoComplete="off"
          icon={ScanBarcode}
          error={error}
          onChange={setCode}
          end={
            <BaseButton type="submit" variant="soft" size="sm" isLoading={isLoading}>
              Check
            </BaseButton>
          }
        />
      </form>
      <CameraScanner onCode={scanned} />
    </div>
  );
}
