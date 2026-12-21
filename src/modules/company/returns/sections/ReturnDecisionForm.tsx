import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMoney } from "@/lib/money";
import { useWarehouseMap } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { isInQuarantine } from "../returns-summary";
import {
  type TDisposition,
  type TQuarantineRow,
  type TReturn,
  returnReasonLabels,
} from "../returns.types";
import { useDecideQuarantine } from "../services/returns.service.hooks";

type TReturnDecisionFormProps = {
  item: TReturn;
  quarantine: TQuarantineRow[];
};

type TDraft = { disposition: TDisposition | ""; shelfId: string };

const dispositionLabels: Record<TDisposition, string> = {
  PUT_BACK: "Put back on a shelf",
  DISPOSE: "Dispose",
  RETURN_TO_SUPPLIER: "Send back to supplier",
};

export function ReturnDecisionForm(props: TReturnDecisionFormProps) {
  const { item, quarantine } = props;
  const decide = useDecideQuarantine();
  const mapQuery = useWarehouseMap(item.warehouse.id);
  const [draft, setDraft] = useState<Record<string, TDraft>>(() =>
    Object.fromEntries(item.items.map((line) => [line.id, { disposition: "", shelfId: "" }])),
  );
  const [error, setError] = useState("");
  const locked = !isInQuarantine(item);

  // Active racked shelves of the warehouse; an expired piece cannot go back on a shelf.
  const shelves = (mapQuery.data?.zones ?? [])
    .flatMap((zone) => zone.racks.flatMap((rack) => rack.shelves))
    .filter((shelf) => shelf.type === "SHELF" && shelf.isActive && shelf.state !== "BLOCKED");
  const update = (lineId: string, change: Partial<TDraft>) =>
    setDraft((current) => ({ ...current, [lineId]: { ...current[lineId], ...change } }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const open = item.items.filter((line) => !line.decision);
    if (open.some((line) => !draft[line.id].disposition)) {
      setError("Choose what happens to every returned item.");
      return;
    }
    if (open.some((line) => draft[line.id].disposition === "PUT_BACK" && !draft[line.id].shelfId)) {
      setError("Choose the shelf for every piece you put back.");
      return;
    }
    setError("");
    try {
      for (const line of open) {
        const row = quarantine.find(
          (entry) =>
            entry.sourceId === item.id &&
            entry.product.id === line.product.id &&
            entry.batch?.id === line.batch?.id,
        );
        if (!row) throw new Error(`${line.product.name} is not in quarantine any more.`);
        const choice = draft[line.id];
        await decide.mutateAsync({
          stockBalanceId: row.id,
          returnId: item.id,
          quantity: line.quantity,
          disposition: choice.disposition as TDisposition,
          targetShelfId: choice.disposition === "PUT_BACK" ? choice.shelfId : undefined,
        });
      }
      toast.success(`${item.returnNumber} decided`, {
        description: "Put back pieces are available again. Disposed pieces count as a loss.",
      });
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not save the decisions.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead className="text-right">Qty</TableHead>
            <TableHead>Reason</TableHead>
            <TableHead>Decision</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {item.items.map((line) => {
            const current = draft[line.id];
            const expired = line.reason === "EXPIRED";
            return (
              <TableRow key={line.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-title-sm">{line.product.name}</span>
                    <span className="text-body-sm text-muted">
                      Batch {line.batch?.batchNumber ?? "—"}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right tabular-nums">{line.quantity}</TableCell>
                <TableCell>{returnReasonLabels[line.reason]}</TableCell>
                <TableCell>
                  {line.decision ? (
                    <span className="text-body-sm">
                      {dispositionLabels[line.decision.disposition]}
                      {line.decision.targetShelf && ` · ${line.decision.targetShelf.code}`}
                    </span>
                  ) : (
                    <div className="flex flex-col gap-1">
                      <Select
                        aria-label={`${line.product.name} decision`}
                        value={current.disposition}
                        disabled={locked}
                        onChange={(event) =>
                          update(line.id, { disposition: event.target.value as TDisposition })
                        }
                      >
                        <option value="">Choose…</option>
                        {/* An expired piece cannot go back on a shelf. */}
                        <option value="PUT_BACK" disabled={expired}>
                          {dispositionLabels.PUT_BACK}
                        </option>
                        <option value="DISPOSE">{dispositionLabels.DISPOSE}</option>
                        <option value="RETURN_TO_SUPPLIER">
                          {dispositionLabels.RETURN_TO_SUPPLIER}
                        </option>
                      </Select>
                      {current.disposition === "PUT_BACK" && (
                        <Select
                          aria-label={`${line.product.name} shelf`}
                          value={current.shelfId}
                          onChange={(event) => update(line.id, { shelfId: event.target.value })}
                        >
                          <option value="">Choose a shelf</option>
                          {shelves.map((shelf) => (
                            <option key={shelf.id} value={shelf.id}>
                              {shelf.code}
                            </option>
                          ))}
                        </Select>
                      )}
                    </div>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <p className="text-body-sm">
        Credit to the shop:{" "}
        <strong className="tabular-nums">{formatMoney(item.creditAmount)}</strong>. It comes off the
        shop&apos;s due, or adds to its balance when the bill is already paid.
      </p>
      <p className="rounded-md bg-surface-soft p-3 text-body-sm text-muted">
        Putting back makes the pieces available again. Disposing removes them and counts a loss.
        Sending back to the supplier makes a debit note only for pieces that were good when
        received.
      </p>
      <FieldError>{error}</FieldError>
      {!locked && (
        <div>
          <Button type="submit" disabled={decide.isPending}>
            Save decisions
          </Button>
        </div>
      )}
    </form>
  );
}
