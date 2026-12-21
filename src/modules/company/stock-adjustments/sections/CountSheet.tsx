import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import {
  useApproveCountLine,
  useRecountCountLine,
  useSaveCountLines,
  useSubmitStockCount,
} from "../services/stock-counts.service.hooks";
import {
  countStatusLabels,
  getCountSummary,
  getDifferenceLabel,
  getScopeLabel,
  isLineEditable,
  lineStatusLabels,
  reasonLabels,
} from "../stock-count-status";
import {
  countReasons,
  type TCountLine,
  type TCountLineInput,
  type TCountReason,
  type TStockCount,
} from "../stock-counts.types";

type TCountSheetProps = {
  count: TStockCount;
  canManage: boolean;
  onError: (message: string) => void;
};

type TDraft = { counted: string; reason: TCountReason | ""; note: string };

function toDraft(line: TCountLine): TDraft {
  return {
    counted: line.countedQty === null ? "" : String(line.countedQty),
    reason: line.reason ?? "",
    note: line.note ?? "",
  };
}

export function CountSheet(props: TCountSheetProps) {
  const { count, canManage, onError } = props;
  const save = useSaveCountLines(count.id);
  const submit = useSubmitStockCount(count.id);
  const approve = useApproveCountLine(count.id);
  const recount = useRecountCountLine(count.id);
  const [drafts, setDrafts] = useState<Record<string, TDraft>>(() =>
    Object.fromEntries(count.items.map((line) => [line.id, toDraft(line)])),
  );
  const summary = getCountSummary(count);
  // The server leaves the system's figure out for staff, so a blind sheet has no such column.
  const blind = count.items.every((line) => line.systemQtyAtStart === undefined);
  const isReview = count.status === "SUBMITTED" || count.status === "PARTLY_APPROVED";

  const setDraft = (lineId: string, changes: Partial<TDraft>) =>
    setDrafts((current) => ({ ...current, [lineId]: { ...current[lineId], ...changes } }));

  const isDirty = (line: TCountLine) => {
    const original = toDraft(line);
    const draft = drafts[line.id];
    return (
      isLineEditable(count, line) &&
      (draft.counted !== original.counted ||
        draft.reason !== original.reason ||
        draft.note !== original.note)
    );
  };
  const dirtyLines = count.items.filter(isDirty);
  const canSubmit =
    dirtyLines.length === 0 &&
    count.items.some((line) => isLineEditable(count, line)) &&
    count.items.every(
      (line) => line.lineStatus !== "NOT_COUNTED" && line.lineStatus !== "NEEDS_REASON",
    );

  const handleSave = () => {
    const inputs: TCountLineInput[] = [];
    for (const line of dirtyLines) {
      const draft = drafts[line.id];
      const quantity = Number(draft.counted);
      if (draft.counted.trim() === "" || !Number.isInteger(quantity) || quantity < 0) {
        onError(`Enter a whole number for ${line.product.name} on ${line.shelf.code}.`);
        return;
      }
      inputs.push({
        lineId: line.id,
        countedQty: quantity,
        ...(draft.reason ? { reason: draft.reason } : {}),
        ...(draft.note.trim() ? { note: draft.note.trim() } : {}),
      });
    }
    save.mutate(inputs, {
      onSuccess: () => toast.success("Counts saved", { description: `${inputs.length} lines` }),
      onError: (error) => onError(error.message),
    });
  };

  const handleSubmit = () =>
    submit.mutate(undefined, {
      onSuccess: () =>
        toast.success("Count sent", {
          description: `${count.countNumber} is waiting for approval`,
        }),
      onError: (error) => onError(error.message),
    });

  const handleApprove = (line: TCountLine) => {
    const reason = drafts[line.id].reason;
    if (!reason) {
      onError("Choose the reason for the correction first.");
      return;
    }
    approve.mutate(
      { lineId: line.id, reason },
      {
        onSuccess: () =>
          toast.success("Correction approved", {
            description: `${line.product.name} on ${line.shelf.code}`,
          }),
        onError: (error) => onError(error.message),
      },
    );
  };

  const handleRecount = (line: TCountLine) =>
    recount.mutate(line.id, {
      onSuccess: () =>
        toast.success("Recount asked", { description: `${line.shelf.code} will be counted again` }),
      onError: (error) => onError(error.message),
    });

  const busy = save.isPending || submit.isPending || approve.isPending || recount.isPending;

  return (
    <section
      className="flex flex-col gap-5 rounded-md border border-hairline bg-canvas p-6"
      aria-label={`Count ${count.countNumber}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-title-md">
              {count.countNumber} · {getScopeLabel(count)}
            </h2>
            <Badge variant={count.status === "OPEN" ? "primary" : "outline"}>
              {countStatusLabels[count.status]}
            </Badge>
          </div>
          <p className="text-body-sm text-muted">
            {count.warehouse.name} · started {formatDate(count.startedAt.slice(0, 10))} by{" "}
            {count.startedBy.name} · counter {count.assignedTo.name}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            disabled={busy || dirtyLines.length === 0}
            onClick={handleSave}
          >
            Save counts
          </Button>
          <Button disabled={busy || !canSubmit} onClick={handleSubmit}>
            Send for approval
          </Button>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Tile label="Counted" value={`${summary.counted} of ${summary.total}`} />
        {!blind && (
          <>
            <Tile label="Matched" value={String(summary.matched)} />
            <Tile label="Differences" value={String(summary.differences)} />
            <Tile label="Waiting for approval" value={String(summary.waiting)} />
          </>
        )}
      </dl>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Shelf</TableHead>
            <TableHead>Product · batch</TableHead>
            {!blind && <TableHead className="text-right">Expected</TableHead>}
            <TableHead className="text-right">Counted</TableHead>
            {!blind && <TableHead className="text-right">Difference</TableHead>}
            <TableHead>Status</TableHead>
            <TableHead>Reason</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {count.items.map((line) => {
            const draft = drafts[line.id];
            const editable = isLineEditable(count, line);
            const reviewable = canManage && isReview && line.lineStatus === "PENDING_APPROVAL";
            const showReason =
              editable &&
              (line.lineStatus === "NEEDS_REASON" ||
                line.lineStatus === "PENDING_APPROVAL" ||
                (line.difference ?? 0) !== 0);
            return (
              <TableRow key={line.id}>
                <TableCell className="whitespace-nowrap">{line.shelf.code}</TableCell>
                <TableCell>
                  {line.product.name}
                  {line.batch && <span className="text-muted"> · {line.batch.batchNumber}</span>}
                </TableCell>
                {!blind && (
                  <TableCell className="text-right tabular-nums">{line.systemQtyAtStart}</TableCell>
                )}
                <TableCell className="text-right">
                  {editable ? (
                    <Input
                      aria-label={`Counted ${line.product.name} on ${line.shelf.code}`}
                      className="ml-auto w-24 text-right"
                      inputMode="numeric"
                      value={draft.counted}
                      onChange={(event) => setDraft(line.id, { counted: event.target.value })}
                    />
                  ) : (
                    <span className="tabular-nums">{line.countedQty ?? "—"}</span>
                  )}
                </TableCell>
                {!blind && (
                  <TableCell className="text-right tabular-nums">
                    {getDifferenceLabel(line)}
                  </TableCell>
                )}
                <TableCell className="whitespace-nowrap">
                  {lineStatusLabels[line.lineStatus]}
                </TableCell>
                <TableCell>
                  {showReason || reviewable ? (
                    <div className="flex flex-col gap-2">
                      <Select
                        aria-label={`Reason for ${line.product.name} on ${line.shelf.code}`}
                        value={draft.reason}
                        onChange={(event) =>
                          setDraft(line.id, { reason: event.target.value as TCountReason })
                        }
                      >
                        <option value="">Choose a reason</option>
                        {countReasons.map((reason) => (
                          <option key={reason} value={reason}>
                            {reasonLabels[reason]}
                          </option>
                        ))}
                      </Select>
                      <Input
                        aria-label={`Note for ${line.product.name} on ${line.shelf.code}`}
                        placeholder="Note (optional)"
                        value={draft.note}
                        disabled={!editable}
                        onChange={(event) => setDraft(line.id, { note: event.target.value })}
                      />
                      {reviewable && (
                        <div className="flex flex-wrap gap-2">
                          <Button size="sm" disabled={busy} onClick={() => handleApprove(line)}>
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            disabled={busy}
                            onClick={() => handleRecount(line)}
                          >
                            Ask for recount
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : line.reason ? (
                    <span className="text-body-sm">
                      {reasonLabels[line.reason]}
                      {line.note && <span className="text-muted"> · {line.note}</span>}
                      {line.decidedBy && (
                        <span className="text-muted"> · {line.decidedBy.name}</span>
                      )}
                    </span>
                  ) : (
                    "—"
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <p className="rounded-md bg-surface-soft p-3 text-body-sm text-muted">
        Approved corrections are written to the stock movements with the reason, the counter and the
        approver, and can&apos;t be edited. A correction can&apos;t take stock below what is
        reserved.
      </p>
    </section>
  );
}

type TTileProps = { label: string; value: string };

function Tile(props: TTileProps) {
  const { label, value } = props;

  return (
    <div className="flex flex-col rounded-md border border-hairline p-3">
      <dt className="text-caption text-muted">{label}</dt>
      <dd className="text-title-md tabular-nums">{value}</dd>
    </div>
  );
}
