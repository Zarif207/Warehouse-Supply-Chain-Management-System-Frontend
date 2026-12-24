import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TourStop } from "./TourStop";

const rows = [
  ["−1 mango juice", "Damaged", "Arif K.", "Approved"],
  ["−4 milk powder", "Expired", "Arif K.", "Waiting"],
  ["+96 mango juice", "GRN-221", "Rafi H.", "Locked"],
];

export function LedgerStop() {
  return (
    <TourStop
      id="audit"
      kicker="Stop 6 · The record"
      title={
        <>
          Every change leaves <span className="site-mark">a record.</span>
        </>
      }
      text="Stock is never edited directly. Counts that don't match need a reason and a manager's approval; then the change is written to a ledger nobody can rewrite."
      reverse
      tinted
    >
      <div className="overflow-x-auto rounded-lg border border-hairline bg-canvas">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Change</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>By</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(([change, reason, by, status]) => (
              <TableRow key={change}>
                <TableCell>{change}</TableCell>
                <TableCell>{reason}</TableCell>
                <TableCell>{by}</TableCell>
                <TableCell>
                  <Badge>{status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </TourStop>
  );
}
