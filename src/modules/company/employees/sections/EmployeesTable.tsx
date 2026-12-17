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
import { getInitials } from "@/modules/company/workspace-shell/workspace-session";
import { describeRole } from "../employee-access";
import type { TEmployee, TWarehouseOption } from "../employees.types";

type TEmployeesTableProps = {
  employees: TEmployee[];
  warehouses: TWarehouseOption[];
  onEditAccess: (employee: TEmployee) => void;
  onResend: (employee: TEmployee) => void;
  onCancelInvitation: (employee: TEmployee) => void;
  onMakeInactive: (employee: TEmployee) => void;
  onMakeActive: (employee: TEmployee) => void;
};

export function EmployeesTable(props: TEmployeesTableProps) {
  const { employees, warehouses, ...actions } = props;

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
          <EmployeeRow key={employee.id} employee={employee} warehouses={warehouses} {...actions} />
        ))}
      </TableBody>
    </Table>
  );
}

type TEmployeeRowProps = Omit<TEmployeesTableProps, "employees"> & { employee: TEmployee };

function EmployeeRow(props: TEmployeeRowProps) {
  const {
    employee,
    warehouses,
    onEditAccess,
    onResend,
    onCancelInvitation,
    onMakeInactive,
    onMakeActive,
  } = props;
  const warehouseNames = employee.warehouseIds
    .map((id) => warehouses.find((warehouse) => warehouse.id === id)?.name ?? id)
    .join(", ");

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
      <TableCell className="whitespace-nowrap text-muted">{employee.lastActive}</TableCell>
      <TableCell>
        <StatusCell employee={employee} />
      </TableCell>
      <TableCell className="text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="icon" size="icon" aria-label={`Actions for ${employee.name}`}>
              <MoreHorizontal aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {employee.status !== "inactive" && (
              <DropdownMenuItem onSelect={() => onEditAccess(employee)}>
                View and edit access
              </DropdownMenuItem>
            )}
            {employee.status === "invited" && (
              <>
                <DropdownMenuItem onSelect={() => onResend(employee)}>
                  Resend invitation
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => onCancelInvitation(employee)}>
                  Cancel invitation
                </DropdownMenuItem>
              </>
            )}
            {employee.status === "active" && (
              <DropdownMenuItem onSelect={() => onMakeInactive(employee)}>
                Make inactive
              </DropdownMenuItem>
            )}
            {employee.status === "inactive" && (
              <DropdownMenuItem onSelect={() => onMakeActive(employee)}>
                Make active
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}

function StatusCell(props: { employee: TEmployee }) {
  const { employee } = props;

  if (employee.status === "invited") {
    return (
      <div className="flex flex-col items-start gap-1">
        <Badge variant="primary">Invitation sent</Badge>
        {employee.invitationExpiresAt && (
          <span className="text-body-sm text-muted">
            Valid until {formatDate(employee.invitationExpiresAt)}
          </span>
        )}
      </div>
    );
  }
  return (
    <Badge variant={employee.status === "active" ? "neutral" : "outline"}>
      {employee.status === "active" ? "Active" : "Inactive"}
    </Badge>
  );
}
