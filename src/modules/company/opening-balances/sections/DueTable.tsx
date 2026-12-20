import { Wallet } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt } from "@/lib/formatNumber";
import type { TOpeningDue } from "../opening-balances.types";
import { EntryState } from "./EntryState";

type TDueTableProps = {
  dues: TOpeningDue[];
  partyLabel: "shop" | "supplier";
  onRemove: (id: string) => void;
};

export function DueTable(props: TDueTableProps) {
  const { dues, partyLabel, onRemove } = props;
  const isShop = partyLabel === "shop";

  if (dues.length === 0) {
    return (
      <EmptyState
        icon={Wallet}
        title="No dues yet"
        description={
          isShop
            ? "Add every shop that still has to pay you for old orders."
            : "Add every supplier you still have to pay for old orders."
        }
      />
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{isShop ? "Shop" : "Supplier"}</TableHead>
          <TableHead className="text-right">{isShop ? "Owes us" : "We owe"}</TableHead>
          <TableHead>State</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dues.map((due) => (
          <TableRow key={due.id}>
            <TableCell className="text-title-sm">{due.partyName}</TableCell>
            <TableCell className="text-right whitespace-nowrap">{formatBdt(due.amount)}</TableCell>
            <TableCell>
              <EntryState
                state={due.state}
                name={due.partyName}
                onRemove={() => onRemove(due.id)}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
