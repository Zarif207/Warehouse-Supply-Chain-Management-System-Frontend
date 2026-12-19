import { MoreHorizontal } from "lucide-react";
import { Link } from "@/components/navigation/Link";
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
import { formatBdt } from "@/lib/formatNumber";
import type { TSupplier } from "../suppliers.types";

type TSuppliersTableProps = {
  suppliers: TSupplier[];
  companySlug: string;
  canEdit: boolean;
  onEdit: (supplier: TSupplier) => void;
};

export function SuppliersTable(props: TSuppliersTableProps) {
  const { suppliers, companySlug, canEdit, onEdit } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Supplier</TableHead>
          <TableHead className="text-right">Owed</TableHead>
          <TableHead className="text-right">Paid</TableHead>
          <TableHead className="text-right">Due</TableHead>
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
                <Link
                  href={`/workspace/${companySlug}/suppliers/${supplier.id}`}
                  className="text-title-sm hover:underline"
                >
                  {supplier.name}
                </Link>
                <span className="text-body-sm text-muted">
                  {supplier.supplies || "No products listed"}
                  {supplier.usesPortal ? " · portal access on" : ""}
                </span>
              </div>
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(supplier.owed)}
            </TableCell>
            <TableCell className="text-right tabular-nums whitespace-nowrap">
              {formatBdt(supplier.paid)}
            </TableCell>
            <TableCell className="text-right">
              {supplier.payable === 0 ? (
                <Badge variant="neutral">Paid</Badge>
              ) : (
                <span className="tabular-nums whitespace-nowrap text-error-strong">
                  {formatBdt(supplier.payable)}
                </span>
              )}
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
