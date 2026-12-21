import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { useStaffMembers } from "@/modules/company/sales-orders/services/sales-orders.service.hooks";
import {
  useWarehouseMap,
  useWarehouses,
} from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { scopeLabels } from "../stock-count-status";
import {
  countScopeTypes,
  type TCountScopeType,
  type TStartCountValues,
} from "../stock-counts.types";

type TStartCountDialogProps = {
  open: boolean;
  saving: boolean;
  serverError: string;
  onSave: (values: TStartCountValues) => void;
  onClose: () => void;
};

export function StartCountDialog(props: TStartCountDialogProps) {
  const { open, saving, serverError, onSave, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Start a count</DialogTitle>
          <DialogDescription>
            Choose what to count and who counts it. The counter will not see the system&apos;s
            figure.
          </DialogDescription>
        </DialogHeader>
        <StartCountForm
          saving={saving}
          serverError={serverError}
          onSave={onSave}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}

type TErrors = { warehouse?: string; scopeRef?: string; counter?: string };

type TStartCountFormProps = Pick<TStartCountDialogProps, "saving" | "serverError" | "onSave"> & {
  onCancel: () => void;
};

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function StartCountForm(props: TStartCountFormProps) {
  const { saving, serverError, onSave, onCancel } = props;
  const warehousesQuery = useWarehouses();
  const staffQuery = useStaffMembers();
  const [warehouseId, setWarehouseId] = useState("");
  const [scopeType, setScopeType] = useState<TCountScopeType>("SHELF");
  const [scopeRefId, setScopeRefId] = useState("");
  const [counterId, setCounterId] = useState("");
  const [errors, setErrors] = useState<TErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: TErrors = {};
    if (!warehouseId) next.warehouse = "Choose a warehouse.";
    if (scopeType !== "WAREHOUSE" && !scopeRefId) {
      next.scopeRef = `Choose the ${scopeType.toLowerCase()} to count.`;
    }
    if (!counterId) next.counter = "Choose who counts.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({
      warehouseId,
      scopeType,
      scopeRefId: scopeType === "WAREHOUSE" ? null : scopeRefId,
      assignedToMemberId: counterId,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label htmlFor="count-warehouse">Warehouse</Label>
        <Select
          id="count-warehouse"
          value={warehouseId}
          aria-invalid={errors.warehouse ? true : undefined}
          onChange={(event) => {
            setWarehouseId(event.target.value);
            setScopeRefId("");
          }}
        >
          <option value="">Choose a warehouse</option>
          {(warehousesQuery.data ?? []).map((warehouse) => (
            <option key={warehouse.id} value={warehouse.id}>
              {warehouse.name}
            </option>
          ))}
        </Select>
        <FieldError>{errors.warehouse}</FieldError>
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="count-scope">What to count</Label>
        <Select
          id="count-scope"
          value={scopeType}
          onChange={(event) => {
            setScopeType(event.target.value as TCountScopeType);
            setScopeRefId("");
          }}
        >
          {countScopeTypes.map((type) => (
            <option key={type} value={type}>
              {scopeLabels[type]}
            </option>
          ))}
        </Select>
      </div>
      {scopeType !== "WAREHOUSE" && warehouseId && (
        <ScopePicker
          // A new warehouse has its own map, so the picker starts again.
          key={warehouseId}
          warehouseId={warehouseId}
          scopeType={scopeType}
          value={scopeRefId}
          error={errors.scopeRef}
          onChange={setScopeRefId}
        />
      )}
      <div className="flex flex-col gap-1">
        <Label htmlFor="count-counter">Counter</Label>
        <Select
          id="count-counter"
          value={counterId}
          aria-invalid={errors.counter ? true : undefined}
          onChange={(event) => setCounterId(event.target.value)}
        >
          <option value="">Choose a staff member</option>
          {(staffQuery.data ?? []).map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </Select>
        <FieldError>{errors.counter}</FieldError>
      </div>
      <FieldError>{serverError}</FieldError>
      <DialogFooter>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          Start count
        </Button>
      </DialogFooter>
    </form>
  );
}

type TScopePickerProps = {
  warehouseId: string;
  scopeType: Exclude<TCountScopeType, "WAREHOUSE">;
  value: string;
  error?: string;
  onChange: (id: string) => void;
};

// F14: one shelf, rack, zone or the whole warehouse, picked from the warehouse map.
function ScopePicker(props: TScopePickerProps) {
  const { warehouseId, scopeType, value, error, onChange } = props;
  const mapQuery = useWarehouseMap(warehouseId);
  const zones = mapQuery.data?.zones ?? [];
  const options =
    scopeType === "ZONE"
      ? zones.map((zone) => ({ id: zone.id, label: zone.name }))
      : scopeType === "RACK"
        ? zones.flatMap((zone) => zone.racks.map((rack) => ({ id: rack.id, label: rack.code })))
        : zones.flatMap((zone) =>
            zone.racks.flatMap((rack) =>
              rack.shelves
                .filter((shelf) => shelf.isActive)
                .map((shelf) => ({ id: shelf.id, label: shelf.code })),
            ),
          );

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="count-scope-ref">
        {scopeType === "SHELF" ? "Shelf" : scopeType === "RACK" ? "Rack" : "Zone"}
      </Label>
      <Select
        id="count-scope-ref"
        value={value}
        disabled={mapQuery.isPending}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{mapQuery.isPending ? "Loading…" : "Choose"}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </Select>
      <FieldError>{error}</FieldError>
    </div>
  );
}
