import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCount } from "@/lib/formatNumber";
import { getGoodTotal, getItemsLabel, getSentTotal } from "../transfers-calc";
import type { TTransfer } from "../transfers.types";
import { TransferStatusBadge } from "./TransferStatusBadge";

type TTransfersTableProps = {
  transfers: TTransfer[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function TransfersTable(props: TTransfersTableProps) {
  const { transfers, selectedId, onSelect } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Transfer</TableHead>
          <TableHead>Route</TableHead>
          <TableHead>Items</TableHead>
          <TableHead className="text-right">Sent · received</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transfers.map((transfer) => {
          const isDone =
            transfer.status === "received" || transfer.status === "received_with_difference";
          return (
            <TableRow
              key={transfer.id}
              data-state={transfer.id === selectedId ? "selected" : undefined}
            >
              <TableCell>
                <Button
                  variant="secondary"
                  size="sm"
                  aria-pressed={transfer.id === selectedId}
                  onClick={() => onSelect(transfer.id)}
                >
                  {transfer.number}
                </Button>
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {shortName(transfer.fromWarehouse)} → {shortName(transfer.toWarehouse)}
              </TableCell>
              <TableCell>{getItemsLabel(transfer)}</TableCell>
              <TableCell className="text-right tabular-nums whitespace-nowrap">
                {formatCount(getSentTotal(transfer))} ·{" "}
                {isDone ? formatCount(getGoodTotal(transfer)) : "—"}
              </TableCell>
              <TableCell>
                <TransferStatusBadge status={transfer.status} isSuggested={transfer.isSuggested} />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

// "Dhaka Main Warehouse" becomes "Dhaka" so the route fits in one table cell.
export function shortName(warehouse: string) {
  return warehouse.split(" ")[0];
}
