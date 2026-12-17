import { FieldError } from "@/components/ui/field-error";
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
import { formatCount } from "@/lib/formatNumber";
import { getArrived } from "../receiving-calc";
import type { TArrivalLine, TLineDraft, TLineErrors } from "../receiving.types";

type TQualityCheckTableProps = {
  lines: TArrivalLine[];
  drafts: Record<string, TLineDraft>;
  errors: Record<string, TLineErrors>;
  onChange: (lineId: string, field: keyof TLineDraft, value: string) => void;
};

export function QualityCheckTable(props: TQualityCheckTableProps) {
  const { lines, drafts, errors, onChange } = props;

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
          <TableHead>Shelf</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lines.map((line) => {
          const draft = drafts[line.id];
          const lineErrors = errors[line.id] ?? {};
          return (
            <TableRow key={line.id} className="align-top">
              <TableCell>
                <div className="flex flex-col">
                  <span className="text-title-sm">{line.productName}</span>
                  <span className="text-body-sm text-muted">{line.sku}</span>
                </div>
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCount(line.expected)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCount(getArrived(draft))}
              </TableCell>
              <TableCell className="min-w-28">
                <Input
                  inputMode="numeric"
                  aria-label={`Good pieces of ${line.productName}`}
                  value={draft.good}
                  aria-invalid={lineErrors.good ? true : undefined}
                  onChange={(event) => onChange(line.id, "good", event.target.value)}
                />
                <FieldError>{lineErrors.good}</FieldError>
              </TableCell>
              <TableCell className="min-w-28">
                <Input
                  inputMode="numeric"
                  aria-label={`Damaged pieces of ${line.productName}`}
                  value={draft.damaged}
                  aria-invalid={lineErrors.damaged ? true : undefined}
                  onChange={(event) => onChange(line.id, "damaged", event.target.value)}
                />
                <FieldError>{lineErrors.damaged}</FieldError>
              </TableCell>
              <TableCell className="min-w-48">
                {line.tracksBatches ? (
                  <div className="flex flex-col gap-2">
                    <Input
                      aria-label={`Batch number of ${line.productName}`}
                      placeholder="Batch number"
                      value={draft.batch}
                      aria-invalid={lineErrors.batch ? true : undefined}
                      onChange={(event) => onChange(line.id, "batch", event.target.value)}
                    />
                    <FieldError>{lineErrors.batch}</FieldError>
                    <Input
                      type="date"
                      aria-label={`Expiry date of ${line.productName}`}
                      value={draft.expiry}
                      aria-invalid={lineErrors.expiry ? true : undefined}
                      onChange={(event) => onChange(line.id, "expiry", event.target.value)}
                    />
                    <FieldError>{lineErrors.expiry}</FieldError>
                  </div>
                ) : (
                  <span className="text-body-sm text-muted">No batch tracking</span>
                )}
              </TableCell>
              <TableCell className="min-w-32">
                <Select
                  aria-label={`Shelf for ${line.productName}`}
                  value={draft.shelf}
                  aria-invalid={lineErrors.shelf ? true : undefined}
                  onChange={(event) => onChange(line.id, "shelf", event.target.value)}
                >
                  {line.shelves.map((shelf) => (
                    <option key={shelf} value={shelf}>
                      {shelf}
                    </option>
                  ))}
                </Select>
                <FieldError>{lineErrors.shelf}</FieldError>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
