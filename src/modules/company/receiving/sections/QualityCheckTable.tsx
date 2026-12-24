import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCount } from "@/lib/formatNumber";
import { getArrived, getLineArrived } from "../receiving-calc";
import type { TPartDraft, TPartErrors, TPartField, TReceivingLine } from "../receiving.types";

type TQualityCheckTableProps = {
  lines: TReceivingLine[];
  drafts: Record<string, TPartDraft[]>;
  errors: Record<string, TPartErrors>;
  lineErrors: Record<string, string>;
  onChange: (itemId: string, partKey: string, field: TPartField, value: string) => void;
  onAddPart: (itemId: string) => void;
  onRemovePart: (itemId: string, partKey: string) => void;
};

export function QualityCheckTable(props: TQualityCheckTableProps) {
  const { lines, drafts, errors, lineErrors, onChange, onAddPart, onRemovePart } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead className="text-right">Expected</TableHead>
          <TableHead className="text-right">Arrived</TableHead>
          <TableHead>Good</TableHead>
          <TableHead>Damaged</TableHead>
          <TableHead>Batch · expiry</TableHead>
          <TableHead>Goes to</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lines.map((line) => {
          const itemId = line.purchaseOrderItemId;
          const parts = drafts[itemId] ?? [];
          const name = line.product.name;
          return parts.map((part, index) => {
            const partErrors = errors[part.key] ?? {};
            return (
              <TableRow key={part.key} className="align-top">
                <TableCell>
                  {index === 0 ? (
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-col">
                        <span className="text-title-sm">{name}</span>
                        <span className="text-body-sm text-muted">{line.product.sku}</span>
                      </div>
                      {line.product.tracksBatch && (
                        <Button
                          variant="secondary"
                          size="sm"
                          className="w-fit"
                          onClick={() => onAddPart(itemId)}
                        >
                          <Plus aria-hidden="true" />
                          Another batch
                        </Button>
                      )}
                      <FieldError>{lineErrors[itemId]}</FieldError>
                    </div>
                  ) : (
                    <Button
                      variant="icon"
                      size="icon"
                      aria-label={`Remove the extra batch of ${name}`}
                      onClick={() => onRemovePart(itemId, part.key)}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  )}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {index === 0 ? formatCount(line.quantityOutstanding) : ""}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCount(index === 0 ? getLineArrived(parts) : getArrived(part))}
                </TableCell>
                <TableCell className="min-w-28">
                  <Input
                    inputMode="numeric"
                    aria-label={`Good pieces of ${name}`}
                    value={part.good}
                    aria-invalid={partErrors.good || lineErrors[itemId] ? true : undefined}
                    onChange={(event) => onChange(itemId, part.key, "good", event.target.value)}
                  />
                  <FieldError>{partErrors.good}</FieldError>
                </TableCell>
                <TableCell className="min-w-28">
                  <Input
                    inputMode="numeric"
                    aria-label={`Damaged pieces of ${name}`}
                    value={part.damaged}
                    aria-invalid={partErrors.damaged ? true : undefined}
                    onChange={(event) => onChange(itemId, part.key, "damaged", event.target.value)}
                  />
                  <FieldError>{partErrors.damaged}</FieldError>
                </TableCell>
                <TableCell className="min-w-48">
                  {line.product.tracksBatch ? (
                    <div className="flex flex-col gap-2">
                      <Input
                        aria-label={`Batch number of ${name}`}
                        placeholder="Batch number"
                        value={part.batch}
                        aria-invalid={partErrors.batch ? true : undefined}
                        onChange={(event) =>
                          onChange(itemId, part.key, "batch", event.target.value)
                        }
                      />
                      <FieldError>{partErrors.batch}</FieldError>
                      <Input
                        type="date"
                        aria-label={`Expiry date of ${name}`}
                        value={part.expiry}
                        aria-invalid={partErrors.expiry ? true : undefined}
                        onChange={(event) =>
                          onChange(itemId, part.key, "expiry", event.target.value)
                        }
                      />
                      <FieldError>{partErrors.expiry}</FieldError>
                    </div>
                  ) : (
                    <span className="text-body-sm text-muted">No batch tracking</span>
                  )}
                </TableCell>
                <TableCell className="min-w-32 text-body-sm text-muted">
                  Dock, then {line.suggestedShelf?.code ?? "a shelf"}
                </TableCell>
              </TableRow>
            );
          });
        })}
      </TableBody>
    </Table>
  );
}
