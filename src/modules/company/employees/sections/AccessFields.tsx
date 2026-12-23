import { Checkbox } from "@/components/ui/checkbox";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { TextField } from "@/components/TextField";
import { roleLabels, type TAccessDraft, type TAccessErrors } from "../employee-access";
import type { TGrantableRole } from "../employees.types";
import type { TWarehouse } from "@/modules/company/warehouses/warehouses.types";

type TAccessFieldsProps = {
  // Prefix keeps ids unique between the invite form and the access form.
  idPrefix: string;
  draft: TAccessDraft;
  errors: TAccessErrors;
  warehouses: Pick<TWarehouse, "id" | "name">[];
  onChange: (patch: Partial<TAccessDraft>) => void;
};

// The role, warehouse and permission fields. The invite and edit access dialogs share them.
export function AccessFields(props: TAccessFieldsProps) {
  const { idPrefix, draft, errors, warehouses, onChange } = props;
  const isManager = draft.role === "MANAGER";

  const toggleWarehouse = (id: string, checked: boolean) =>
    onChange({
      warehouseIds: checked
        ? [...draft.warehouseIds, id]
        : draft.warehouseIds.filter((item) => item !== id),
    });

  return (
    <>
      <div className="flex flex-col gap-1">
        <Label htmlFor={`${idPrefix}-role`}>Role</Label>
        <Select
          id={`${idPrefix}-role`}
          value={draft.role}
          onChange={(event) => onChange({ role: event.target.value as TGrantableRole })}
        >
          <option value="MANAGER">{roleLabels.MANAGER}</option>
          <option value="STAFF">{roleLabels.STAFF}</option>
        </Select>
      </div>

      <fieldset
        className="flex flex-col gap-2"
        aria-describedby={errors.warehouseIds ? `${idPrefix}-warehouses-error` : undefined}
      >
        <legend className="mb-1 text-body-sm font-medium">
          Warehouses this person can work in
        </legend>
        {warehouses.map((warehouse) => (
          <div key={warehouse.id} className="flex items-center gap-3">
            <Checkbox
              id={`${idPrefix}-warehouse-${warehouse.id}`}
              checked={draft.warehouseIds.includes(warehouse.id)}
              onChange={(event) => toggleWarehouse(warehouse.id, event.target.checked)}
            />
            <Label
              htmlFor={`${idPrefix}-warehouse-${warehouse.id}`}
              className="text-body-md text-ink"
            >
              {warehouse.name}
            </Label>
          </div>
        ))}
        <FieldError id={`${idPrefix}-warehouses-error`}>{errors.warehouseIds}</FieldError>
      </fieldset>

      {isManager ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <Checkbox
              id={`${idPrefix}-approve`}
              checked={draft.canApprovePo}
              onChange={(event) => onChange({ canApprovePo: event.target.checked })}
              className="mt-0.5"
            />
            <div className="flex flex-col">
              <Label htmlFor={`${idPrefix}-approve`} className="text-body-md text-ink">
                Can approve purchase orders
              </Label>
              <span className="text-body-sm text-muted">
                Up to the amount you set. You are always notified.
              </span>
            </div>
          </div>
          {draft.canApprovePo && (
            <TextField
              idPrefix={idPrefix}
              name="approvalLimitAmount"
              placeholder="50000"
              type="number"
              label="Approval limit (BDT)"
              value={draft.approvalLimitAmount}
              error={errors.approvalLimitAmount}
              onChange={(_, value) => onChange({ approvalLimitAmount: value })}
            />
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <Checkbox
              id={`${idPrefix}-sales`}
              checked={draft.isSalesRep}
              onChange={(event) => onChange({ isSalesRep: event.target.checked })}
              className="mt-0.5"
            />
            <div className="flex flex-col">
              <Label htmlFor={`${idPrefix}-sales`} className="text-body-md text-ink">
                Can take sales orders (SR)
              </Label>
              <span className="text-body-sm text-muted">
                Lets this person visit shops and take orders.
              </span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Checkbox
              id={`${idPrefix}-shops`}
              checked={draft.canAddShops}
              onChange={(event) => onChange({ canAddShops: event.target.checked })}
              className="mt-0.5"
            />
            <div className="flex flex-col">
              <Label htmlFor={`${idPrefix}-shops`} className="text-body-md text-ink">
                Can add new shops
              </Label>
              <span className="text-body-sm text-muted">
                A separate permission: it works with or without taking orders.
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
