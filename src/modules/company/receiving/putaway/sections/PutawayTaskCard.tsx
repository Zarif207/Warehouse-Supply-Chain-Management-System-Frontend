import { type FormEvent, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { formatCount } from "@/lib/formatNumber";
import { formatDate } from "@/lib/formatDate";
import { checkDraft, emptyDraft, getPlaces, isExpired } from "../putaway-calc";
import type { TPutawayDraft, TPutawayTask } from "../putaway.types";

type TPutawayTaskCardProps = {
  task: TPutawayTask;
  today: string;
  onPutAway: (task: TPutawayTask, draft: TPutawayDraft) => void;
};

export function PutawayTaskCard(props: TPutawayTaskCardProps) {
  const { task, today, onPutAway } = props;
  const [draft, setDraft] = useState(() => emptyDraft(task, today));
  const [error, setError] = useState("");

  const expired = isExpired(task, today);
  const places = getPlaces(task, today);
  const idBase = `putaway-${task.id}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = checkDraft(task, draft);
    setError(message);
    if (!message) onPutAway(task, draft);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-title-md">{task.productName}</h2>
          {expired && <Badge variant="error">Expired</Badge>}
        </div>
        <p className="text-body-sm text-muted">
          {formatCount(task.quantity)} pieces · {task.receiptNumber} · {task.poNumber} ·{" "}
          {task.warehouseName}
        </p>
        <p className="text-body-sm text-muted">
          {task.batch ? `Batch ${task.batch}` : "No batch tracking"}
          {task.expiry && ` · expires ${formatDate(task.expiry)}`}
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
            value={draft.place}
            onChange={(event) => setDraft({ ...draft, place: event.target.value })}
          >
            {places.map((place) => (
              <option key={place}>{place}</option>
            ))}
          </Select>
        </div>
        <Button type="submit">{expired ? "Move to quarantine" : "Put away"}</Button>
      </div>
      {error && (
        <div className="lg:basis-full">
          <FieldError>{error}</FieldError>
        </div>
      )}
    </form>
  );
}
