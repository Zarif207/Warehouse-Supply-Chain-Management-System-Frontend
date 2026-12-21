import { type FormEvent, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { useWarehouseMap } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { checkDraft, emptyDraft, getPlaces, isExpired } from "../putaway-calc";
import type { TPutawayInput, TPutawayTask } from "../putaway.types";

type TPutawayTaskCardProps = {
  task: TPutawayTask;
  today: string;
  saving: boolean;
  onPutAway: (task: TPutawayTask, input: TPutawayInput) => void;
};

export function PutawayTaskCard(props: TPutawayTaskCardProps) {
  const { task, today, saving, onPutAway } = props;
  // The shelves of the task's warehouse. Staff who cannot read the map get the suggestion only.
  const mapQuery = useWarehouseMap(task.warehouse.id);
  const places = getPlaces(task, mapQuery.data, today);
  const [draft, setDraft] = useState(() => emptyDraft(task));
  const [error, setError] = useState("");

  const expired = isExpired(task, today);
  const idBase = `putaway-${task.stockBalanceId}`;
  // The first place is the default until staff choose another one.
  const shelfId = places.some((place) => place.id === draft.shelfId)
    ? draft.shelfId
    : (places[0]?.id ?? "");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = checkDraft(task, { ...draft, shelfId });
    setError(message);
    if (message) return;
    onPutAway(task, {
      quantity: Number(draft.quantity),
      shelfId,
      shelfCode: places.find((place) => place.id === shelfId)?.code ?? "",
      isQuarantine: expired,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-title-md">{task.product.name}</h2>
          {expired && <Badge variant="error">Expired</Badge>}
        </div>
        <p className="text-body-sm text-muted">
          {formatCount(task.onHand)} pieces · {task.warehouse.name} · {task.shelf.code}
        </p>
        <p className="text-body-sm text-muted">
          {task.batch ? `Batch ${task.batch.batchNumber}` : "No batch tracking"}
          {task.batch?.expiryDate && ` · expires ${formatDate(task.batch.expiryDate)}`}
        </p>
        {expired && (
          <p className="text-body-sm text-error-strong">Expired goods can only go to quarantine.</p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1 sm:w-28">
          <Label htmlFor={`${idBase}-quantity`}>Pieces</Label>
          <Input
            id={`${idBase}-quantity`}
            inputMode="numeric"
            value={draft.quantity}
            aria-invalid={error ? true : undefined}
            onChange={(event) => setDraft({ ...draft, quantity: event.target.value })}
          />
        </div>
        <div className="flex flex-col gap-1 sm:w-44">
          <Label htmlFor={`${idBase}-place`}>{expired ? "Quarantine bin" : "Shelf"}</Label>
          <Select
            id={`${idBase}-place`}
            value={shelfId}
            onChange={(event) => setDraft({ ...draft, shelfId: event.target.value })}
          >
            {places.map((place) => (
              <option key={place.id} value={place.id}>
                {place.code}
              </option>
            ))}
          </Select>
        </div>
        <Button type="submit" disabled={saving}>
          {expired ? "Move to quarantine" : "Put away"}
        </Button>
      </div>
      {error && (
        <div className="lg:basis-full">
          <FieldError>{error}</FieldError>
        </div>
      )}
    </form>
  );
}
