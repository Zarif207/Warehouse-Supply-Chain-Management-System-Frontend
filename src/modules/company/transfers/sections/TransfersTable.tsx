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
import { getGoodTotal, getItemsLabel, getSentTotal, isDone } from "../transfers-calc";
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
        {transfers.map((transfer) => (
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
                {transfer.transferNumber}
              </Button>
            </TableCell>
            <TableCell className="whitespace-nowrap">
              {transfer.fromWarehouse.name} → {transfer.toWarehouse.name}
            </TableCell>
            <TableCell>{getItemsLabel(transfer)}</TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatCount(getSentTotal(transfer))} ·{" "}
              {isDone(transfer) ? formatCount(getGoodTotal(transfer)) : "Not yet"}
            </TableCell>
            <TableCell>
              <TransferStatusBadge
                status={transfer.status}
                isSuggested={transfer.source === "SUGGESTION"}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
