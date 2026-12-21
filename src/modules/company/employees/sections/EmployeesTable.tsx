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
import { formatDate } from "@/lib/formatDate";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";
import { describeRole } from "../employee-access";
import type { TMember } from "../employees.types";

type TMembersTableProps = {
  employees: TMember[];
  onEditAccess: (employee: TMember) => void;
  onResend: (employee: TMember) => void;
  onCancelInvitation: (employee: TMember) => void;
  onMakeInactive: (employee: TMember) => void;
  onMakeActive: (employee: TMember) => void;
};

export function EmployeesTable(props: TMembersTableProps) {
  const { employees, ...actions } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Person</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Warehouses</TableHead>
          <TableHead>Last active</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {employees.map((employee) => (
          <EmployeeRow key={employee.id} employee={employee} {...actions} />
        ))}
      </TableBody>
    </Table>
  );
}

type TMemberRowProps = Omit<TMembersTableProps, "employees"> & { employee: TMember };

function EmployeeRow(props: TMemberRowProps) {
  const { employee, onEditAccess, onResend, onCancelInvitation, onMakeInactive, onMakeActive } =
    props;
  const warehouseNames = employee.warehouses.map((warehouse) => warehouse.name).join(", ");
  // The owner role cannot be edited or made inactive from the screen (the owner is whoever created the company).
  const isOwner = employee.role === "OWNER";

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-strong text-caption-sm"
            aria-hidden="true"
          >
            {getInitials(employee.name)}
          </span>
          <div className="flex flex-col">
            <span className="text-title-sm">{employee.name}</span>
            <span className="text-body-sm text-muted">{employee.email}</span>
          </div>
        </div>
      </TableCell>
      <TableCell>{describeRole(employee)}</TableCell>
      <TableCell className="text-muted">{warehouseNames}</TableCell>
      <TableCell className="whitespace-nowrap text-muted">
        {employee.lastActiveAt ? formatDate(employee.lastActiveAt) : "—"}
      </TableCell>
      <TableCell>
        <StatusCell employee={employee} />
      </TableCell>
      <TableCell className="text-right">
        {!isOwner && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="icon" size="icon" aria-label={`Actions for ${employee.name}`}>
                <MoreHorizontal aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {employee.status !== "INACTIVE" && (
                <DropdownMenuItem onSelect={() => onEditAccess(employee)}>
                  View and edit access
                </DropdownMenuItem>
              )}
              {employee.status === "INVITED" && (
                <>
                  <DropdownMenuItem onSelect={() => onResend(employee)}>
                    Resend invitation
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => onCancelInvitation(employee)}>
                    Cancel invitation
                  </DropdownMenuItem>
                </>
              )}
              {employee.status === "ACTIVE" && (
                <DropdownMenuItem onSelect={() => onMakeInactive(employee)}>
                  Make inactive
                </DropdownMenuItem>
              )}
              {employee.status === "INACTIVE" && (
                <DropdownMenuItem onSelect={() => onMakeActive(employee)}>
                  Make active
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </TableCell>
    </TableRow>
  );
}

function StatusCell(props: { employee: TMember }) {
  const { employee } = props;

  if (employee.status === "INVITED") {
    return (
      <div className="flex flex-col items-start gap-1">
        <Badge variant="primary">Invitation sent</Badge>
        {employee.invitation?.expiresAt && (
          <span className="text-body-sm text-muted">
            Valid until {formatDate(employee.invitation.expiresAt.slice(0, 10))}
          </span>
        )}
      </div>
    );
  }
  return (
    <Badge variant={employee.status === "ACTIVE" ? "neutral" : "outline"}>
      {employee.status === "ACTIVE" ? "Active" : "Inactive"}
    </Badge>
  );
}
