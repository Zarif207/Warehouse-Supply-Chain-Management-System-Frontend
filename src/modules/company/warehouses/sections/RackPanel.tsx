import { Minus, Plus, Trash2 } from "lucide-react";
import { FormField, TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Select } from "@/components/ui/select";
import { MAX_SHELVES, shelfCodes, type TDraftRack, type TFloorZone } from "../floor-draft";

type TNewRackFieldsProps = {
  rack: TDraftRack;
  zones: TFloorZone[];
  zoneRef: string;
  codeError?: string;
  onChange: (change: Partial<TDraftRack>) => void;
  onRemove: () => void;
};

// The right panel for a rack that is not saved yet.
export function NewRackFields(props: TNewRackFieldsProps) {
  const { rack, zones, zoneRef, codeError, onChange, onRemove } = props;
  // A saved rack that still needs its shelves keeps its code and place.
  const isSaved = rack.id !== undefined;

  return (
    <>
      <TextField
        placeholder="A"
        label="Rack code"
        value={rack.code}
        error={codeError}
        disabled={isSaved}
        maxLength={20}
        autoCapitalize="characters"
        onChange={(code) => onChange({ code: code.toUpperCase() })}
      />
      <FormField label="Zone">
        {(field) => (
          <Select
            {...field}
            value={zoneRef}
            disabled={isSaved}
            onChange={(event) => onChange({ zoneRef: event.target.value })}
          >
            {zones.map((zone) => (
              <option key={zone.ref} value={zone.ref}>
                {zone.name}
              </option>
            ))}
          </Select>
        )}
      </FormField>
      <ShelfStepper value={rack.shelves} onChange={(shelves) => onChange({ shelves })} />
      <ShelfCodes codes={shelfCodes(rack.code || "?", 0, rack.shelves)} />
      <ShowIf condition={!isSaved}>
        <BaseButton variant="secondary" onClick={onRemove}>
          <Trash2 aria-hidden="true" />
          Remove
        </BaseButton>
      </ShowIf>
    </>
  );
}

type TShelfStepperProps = {
  value: number;
  min?: number;
  onChange: (value: number) => void;
};

export function ShelfStepper(props: TShelfStepperProps) {
  const { value, min = 1, onChange } = props;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-label font-semibold">Shelves</span>
      <div className="flex w-fit items-center rounded-full border border-hairline">
        <BaseButton
          variant="ghost"
          size="icon"
          className="size-12"
          aria-label="One shelf less"
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          <Minus aria-hidden="true" />
        </BaseButton>
        <output className="w-14 text-center text-title-md tabular-nums" aria-live="polite">
          {value}
        </output>
        <BaseButton
          variant="ghost"
          size="icon"
          className="size-12"
          aria-label="One shelf more"
          disabled={value >= MAX_SHELVES}
          onClick={() => onChange(value + 1)}
        >
          <Plus aria-hidden="true" />
        </BaseButton>
      </div>
    </div>
  );
}

// The codes the server will make, the highest on top, above the floor line.
export function ShelfCodes(props: { codes: string[] }) {
  const { codes } = props;
  if (codes.length === 0) return null;

  return (
    <div className="flex flex-col gap-1.5">
      <ul aria-label="Shelf codes to be made" className="flex flex-col-reverse gap-1.5">
        {codes.map((code) => (
          <li
            key={code}
            className="rounded-sm bg-surface-strong py-2 text-center text-caption tabular-nums"
          >
            {code}
          </li>
        ))}
      </ul>
      <span className="h-1.5 rounded-full bg-ink" aria-hidden="true" />
    </div>
  );
}
