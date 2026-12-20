import { ShieldAlert } from "lucide-react";
import { type FormEvent, useState } from "react";
import { TextField } from "@/components/TextField";
import { formatCount } from "@/lib/formatNumber";
import { checkWarehouse, getShelfPreview } from "../onboarding-form";
import type { TErrors, TWarehouseDraft } from "../onboarding.types";
import { StepActions } from "./StepActions";

type TWarehouseStepProps = {
  draft: TWarehouseDraft;
  onChange: (draft: TWarehouseDraft) => void;
  onBack: () => void;
  onSkip: () => void;
  onNext: () => void;
};

export function WarehouseStep(props: TWarehouseStepProps) {
  const { draft, onChange, onBack, onSkip, onNext } = props;
  const [errors, setErrors] = useState<TErrors<TWarehouseDraft>>({});
  const preview = getShelfPreview(draft);

  const setField = (name: keyof TWarehouseDraft, value: string) =>
    onChange({ ...draft, [name]: name === "code" ? value.trim().toUpperCase() : value });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = checkWarehouse(draft);
    setErrors(next);
    if (Object.keys(next).length === 0) onNext();
  };

  const field = (name: keyof TWarehouseDraft, label: string, type?: "number") => (
    <TextField
      idPrefix="warehouse"
      name={name}
      label={label}
      type={type}
      value={draft[name]}
      error={errors[name]}
      onChange={setField}
    />
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-display-md">Set up your first warehouse</h1>
        <p className="text-body-sm text-muted">
          Give every product an address. Your plan decides how many warehouses you can add later.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        {field("name", "Warehouse name")}
        {field("code", "Short code")}
      </div>
      {field("address", "Address")}

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-2 text-title-sm">Shelf layout</legend>
        <div className="grid gap-4 sm:grid-cols-3">
          {field("zones", "Zones", "number")}
          {field("racksPerZone", "Racks per zone", "number")}
          {field("shelvesPerRack", "Shelves per rack", "number")}
        </div>
        <div className="rounded-sm bg-surface-soft p-4" aria-live="polite">
          {preview ? (
            <>
              <p className="text-title-sm">
                {formatCount(preview.total)} {preview.total === 1 ? "shelf" : "shelves"} will be
                created
              </p>
              <p className="text-body-sm text-muted">
                Codes look like <span className="text-ink">{preview.code}</span>:{" "}
                {preview.explanation}
              </p>
            </>
          ) : (
            <p className="text-body-sm text-muted">
              Enter zones, racks and shelves to see how many shelves will be created.
            </p>
          )}
        </div>
      </fieldset>

      <div className="flex gap-3 rounded-sm border border-hairline p-4">
        <ShieldAlert className="size-5 shrink-0 text-muted" aria-hidden="true" />
        <div className="flex flex-col">
          <p className="text-title-sm">Quarantine area, always included</p>
          <p className="text-body-sm text-muted">
            Damaged, returned and expired goods wait here and can&apos;t be sold until a manager
            decides.
          </p>
        </div>
      </div>
      <StepActions onBack={onBack} onSkip={onSkip} />
    </form>
  );
}
