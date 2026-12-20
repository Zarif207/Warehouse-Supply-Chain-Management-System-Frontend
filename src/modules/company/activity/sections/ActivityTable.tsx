import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { getWarehouseLabel } from "../activity-filter";
import type { TActivityEntry } from "../activity.types";

type TActivityTableProps = {
  entries: TActivityEntry[];
  // One day needs only the time. A longer period shows the date too.
  showDate: boolean;
};

export function ActivityTable(props: TActivityTableProps) {
  const { entries, showDate } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Time</TableHead>
          <TableHead>Who</TableHead>
          <TableHead>What changed</TableHead>
          <TableHead>Warehouse</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {entries.map((entry) => (
          <TableRow key={entry.id} className="align-top">
            <TableCell className="whitespace-nowrap text-muted">
              <time dateTime={`${entry.at}+06:00`}>
                {showDate && <span className="block">{formatDate(entry.at.slice(0, 10))}</span>}
                {entry.at.slice(11)}
              </time>
            </TableCell>
            <TableCell className="whitespace-nowrap">
              <span className="block text-title-sm">{entry.personName}</span>
              <span className="text-caption-sm text-muted">{entry.personRole}</span>
            </TableCell>
            <TableCell className="min-w-64">
              <span className="block text-title-sm">{entry.action}</span>
              <span className="text-muted">{entry.detail}</span>
            </TableCell>
            <TableCell className="whitespace-nowrap">{getWarehouseLabel(entry)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
