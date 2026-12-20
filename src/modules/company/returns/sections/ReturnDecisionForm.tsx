import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt } from "@/lib/formatNumber";
import { getReturnValue, isInQuarantine } from "../returns-summary";
import {
  type TReturn,
  type TReturnDecision,
  type TReturnReason,
  type TShopMoney,
  returnReasons,
} from "../returns.types";

type TReturnDecisionFormProps = {
  item: TReturn;
  onSave: (item: TReturn) => void;
};

type TDraft = { reason: TReturnReason; decision: TReturnDecision };

export function ReturnDecisionForm(props: TReturnDecisionFormProps) {
  const { item, onSave } = props;
  const [draft, setDraft] = useState<Record<string, TDraft>>(() =>
    Object.fromEntries(
      item.lines.map((line) => [line.id, { reason: line.reason, decision: line.decision }]),
    ),
  );
  const [shopMoney, setShopMoney] = useState<TShopMoney>(item.shopMoney);
  const [error, setError] = useState("");
  const locked = !isInQuarantine(item);

  const update = (lineId: string, change: Partial<TDraft>) => {
    setDraft((current) => ({ ...current, [lineId]: { ...current[lineId], ...change } }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (item.lines.some((line) => draft[line.id].decision === "")) {
      setError("Choose what happens to every returned item.");
      return;
    }
    setError("");
    onSave({
      ...item,
      shopMoney,
      lines: item.lines.map((line) => ({ ...line, ...draft[line.id] })),
    });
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
          {item.lines.map((line) => {
            const current = draft[line.id];
            return (
              <TableRow key={line.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-title-sm">{line.productName}</span>
                    <span className="text-body-sm text-muted">Batch {line.batch}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right tabular-nums">{line.quantity}</TableCell>
                <TableCell>
                  <Select
                    aria-label={`${line.productName} reason`}
                    value={current.reason}
                    disabled={locked}
                    onChange={(event) =>
                      update(line.id, { reason: event.target.value as TReturnReason })
                    }
                  >
                    {returnReasons.map((reason) => (
                      <option key={reason}>{reason}</option>
                    ))}
                  </Select>
                </TableCell>
                <TableCell>
                  <Select
                    aria-label={`${line.productName} decision`}
                    value={current.decision}
                    disabled={locked}
                    onChange={(event) =>
                      update(line.id, { decision: event.target.value as TReturnDecision })
                    }
                  >
                    <option value="">Choose…</option>
                    {/* An expired piece cannot go back on a shelf. */}
                    <option value="put_back" disabled={current.reason === "Expired"}>
                      Put back on shelf {line.shelf}
                    </option>
                    <option value="dispose">Dispose</option>
                    <option value="supplier">Send back to supplier</option>
                  </Select>
                  {current.decision === "supplier" && (
                    <p className="mt-1 text-body-sm text-muted">
                      {line.goodWhenReceived
                        ? "A debit note is created."
                        : "No debit note: it arrived damaged."}
                    </p>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
        <div className="flex flex-col gap-1">
          <Label htmlFor={`money-${item.id}`}>Shop money</Label>
          <Select
            id={`money-${item.id}`}
            value={shopMoney}
            disabled={locked}
            onChange={(event) => setShopMoney(event.target.value as TShopMoney)}
          >
            <option value="off_due">Take it off the shop&apos;s due</option>
            <option value="balance">Add to the shop&apos;s balance (already paid)</option>
          </Select>
        </div>
        <p className="text-body-sm">
          Value of returned pieces:{" "}
          <strong className="tabular-nums">{formatBdt(getReturnValue(item))}</strong>
        </p>
      </div>

      <p className="rounded-md bg-surface-soft p-3 text-body-sm text-muted">
        Putting back makes the pieces available again. Disposing removes them and counts a loss at
        the buying price. Sending back to the supplier makes a debit note only for pieces that were
        good when received.
      </p>
      <FieldError>{error}</FieldError>
      {!locked && (
        <div>
          <Button type="submit">Save decisions</Button>
        </div>
      )}
    </form>
  );
}
