import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import type { TSupplier } from "../suppliers.types";

type TSuppliersTableProps = {
  suppliers: TSupplier[];
  canEdit: boolean;
  onEdit: (supplier: TSupplier) => void;
};

export function SuppliersTable(props: TSuppliersTableProps) {
  const { suppliers, canEdit, onEdit } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Supplier</TableHead>
          <TableHead>Contact</TableHead>
          <TableHead>Orders</TableHead>
          <TableHead className="text-right">Open orders</TableHead>
          <TableHead className="text-right">We owe</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {suppliers.map((supplier) => (
          <TableRow key={supplier.id}>
            <TableCell>
              <div className="flex flex-col">
                <span className="text-title-sm">{supplier.name}</span>
                <span className="text-body-sm text-muted">{supplier.address || "No address"}</span>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-col">
                <span>{supplier.contactPerson}</span>
                <span className="text-body-sm text-muted">{supplier.phone}</span>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={supplier.usesPortal ? "neutral" : "outline"}>
                {supplier.usesPortal ? "Portal" : "By phone"}
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {formatCount(supplier.openOrders)}
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(supplier.payable)}
            </TableCell>
            <TableCell className="text-right">
              {canEdit && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="icon" size="icon" aria-label={`Actions for ${supplier.name}`}>
                      <MoreHorizontal aria-hidden="true" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => onEdit(supplier)}>
                      Edit supplier
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
