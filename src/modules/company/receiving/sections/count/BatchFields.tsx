import { ScanBarcode } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import { FieldRow, TextField } from "@/components/form/FormField";
import { todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { CameraScanner } from "@/modules/company/scanner/sections/CameraScanner";
import type { TProblem } from "../../receiving-calc";
import type { TCountPart } from "../../receiving.types";

type TBatchFieldsProps = {
  part: TCountPart;
  problem: TProblem | null;
  onChange: (patch: Partial<TCountPart>) => void;
};

export function BatchFields(props: TBatchFieldsProps) {
  const { part, problem, onChange } = props;
  const onCode = useCallback((batch: string) => onChange({ batch }), [onChange]);
  const canScan = useSyncExternalStore(
    () => () => {},
    () => "BarcodeDetector" in window,
    () => false,
  );

  return (
    <div className="flex flex-col gap-3">
      <FieldRow>
        <TextField
          placeholder="MJ-2412"
          label="Batch number on the carton"
          value={part.batch}
          maxLength={40}
          autoComplete="off"
          icon={ScanBarcode}
          error={problem?.field === "batch" ? problem.message : undefined}
          onChange={(batch) => onChange({ batch })}
        />
        <TextField
          label="Expiry date"
          type="date"
          value={part.expiry}
          error={problem?.field === "expiry" ? problem.message : undefined}
          hint={part.expiry ? describeExpiry(part.expiry) : undefined}
          onChange={(expiry) => onChange({ expiry })}
        />
      </FieldRow>
      {canScan ? <CameraScanner onCode={onCode} /> : null}
    </div>
  );
}

function describeExpiry(expiry: string) {
  const days = Math.round((Date.parse(expiry) - Date.parse(todayInDhaka())) / 86_400_000);
  if (days === 0) return "Expires today";
  const word = Math.abs(days) === 1 ? "day" : "days";
  if (days < 0) return `Expired ${formatCount(-days)} ${word} ago`;
  return `${formatCount(days)} ${word} from today`;
}
