import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/formatDate";
import { countStatusLabels, getScopeLabel } from "../stock-count-status";
import type { TCountStatus, TStockCount } from "../stock-counts.types";

type TStockCountsTableProps = {
  counts: TStockCount[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function StockCountsTable(props: TStockCountsTableProps) {
  const { counts, selectedId, onSelect } = props;

  return (
    <>
      {/* A phone has no room for five columns, so each count is a row of its own. */}
      <ul className="divide-y divide-hairline-soft sm:hidden">
        {counts.map((count) => (
          <li key={count.id}>
            <button
              type="button"
              aria-pressed={count.id === selectedId}
              onClick={() => onSelect(count.id)}
              className={cn(
                "flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3 text-left",
                count.id === selectedId && "bg-primary-soft",
              )}
            >
              <span className="min-w-0">
                <span className="block text-title-sm font-semibold">{count.countNumber}</span>
                <span className="block text-body-sm">
                  {count.warehouse.name} · {getScopeLabel(count)}
                </span>
                <span className="block text-caption-sm text-muted">
                  {count.assignedTo.name}, started {formatDate(count.startedAt.slice(0, 10))}
                </span>
              </span>
              <Badge variant={getVariant(count.status)}>{countStatusLabels[count.status]}</Badge>
            </button>
          </li>
        ))}
      </ul>
      <div className="max-sm:hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Count</TableHead>
              <TableHead>Where</TableHead>
              <TableHead>Counter</TableHead>
              <TableHead>Started</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {counts.map((count) => (
              <TableRow
                key={count.id}
                data-state={count.id === selectedId ? "selected" : undefined}
              >
                <TableCell>
                  <Button
                    variant="secondary"
                    size="sm"
                    aria-pressed={count.id === selectedId}
                    onClick={() => onSelect(count.id)}
                  >
                    {count.countNumber}
                  </Button>
                </TableCell>
                <TableCell>
                  {count.warehouse.name} · {getScopeLabel(count)}
                </TableCell>
                <TableCell>{count.assignedTo.name}</TableCell>
                <TableCell className="whitespace-nowrap">
                  {formatDate(count.startedAt.slice(0, 10))}
                </TableCell>
                <TableCell>
                  <Badge variant={getVariant(count.status)}>
                    {countStatusLabels[count.status]}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

// The text always names the status; the colour only adds emphasis.
function getVariant(status: TCountStatus) {
  if (status === "OPEN") return "primary";
  if (status === "SUBMITTED" || status === "PARTLY_APPROVED") return "outline";
  if (status === "CANCELLED") return "error";
  return "neutral";
}
