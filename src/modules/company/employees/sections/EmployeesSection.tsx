"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import {
  invitationValidDays,
  type TAccess,
  type TEmployee,
  type TInviteValues,
  type TWarehouseOption,
} from "../employees.types";
import { DeactivateEmployeeDialog } from "./DeactivateEmployeeDialog";
import { EmployeeAccessDialog } from "./EmployeeAccessDialog";
import { EmployeesTable } from "./EmployeesTable";
import { InviteEmployeeDialog } from "./InviteEmployeeDialog";

type TEmployeesSectionProps = {
  initialEmployees: TEmployee[];
  warehouses: TWarehouseOption[];
};

export function EmployeesSection(props: TEmployeesSectionProps) {
  const { initialEmployees, warehouses } = props;
  const searchParams = useSearchParams();
  const [employees, setEmployees] = useState(initialEmployees);
  const [isInviting, setIsInviting] = useState(false);
  const [accessTarget, setAccessTarget] = useState<TEmployee | null>(null);
  const [inactiveTarget, setInactiveTarget] = useState<TEmployee | null>(null);

  const query = searchParams.get("q") ?? "";
  const role = searchParams.get("role") ?? "all";
  const status = searchParams.get("status") ?? "current";
  const visible = filterEmployees(employees, { query, role, status });
  const { count, showMore } = useVisibleCount(searchParams.toString());

  const update = (id: string, change: Partial<TEmployee>) =>
    setEmployees((current) =>
      current.map((employee) => (employee.id === id ? { ...employee, ...change } : employee)),
    );

  const handleInvite = (values: TInviteValues) => {
    const expires = new Date(Date.now() + invitationValidDays * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    const created: TEmployee = {
      ...values,
      id: `e-${Date.now()}`,
      status: "invited",
      invitationExpiresAt: expires,
      lastActive: "—",
      openTasks: 0,
      uncollectedCash: 0,
    };
    setEmployees((current) => [created, ...current]);
    setIsInviting(false);
    toast.success("Invitation sent", {
      description: `${values.email} has ${invitationValidDays} days to join.`,
    });
  };

  const handleSaveAccess = (employee: TEmployee, access: TAccess) => {
    update(employee.id, access);
    setAccessTarget(null);
    toast.success("Access saved", { description: employee.name });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search employees"
            placeholder="Search by name or email"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="xl:w-48">
          <Select
            aria-label="Filter by role"
            value={role}
            onChange={(event) => setUrlParam("role", event.target.value, "all")}
          >
            <option value="all">All roles</option>
            <option value="manager">Managers</option>
            <option value="staff">Staff</option>
            <option value="sr">Sales reps (SR)</option>
          </Select>
        </div>
        <div className="xl:w-48">
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => setUrlParam("status", event.target.value, "current")}
          >
            <option value="current">Active and invited</option>
            <option value="active">Active</option>
            <option value="invited">Invited</option>
            <option value="inactive">Inactive</option>
            <option value="all">Everyone</option>
          </Select>
        </div>
        <Button onClick={() => setIsInviting(true)}>
          <Plus aria-hidden="true" />
          Invite employee
        </Button>
      </div>

      <p className="text-body-sm text-muted" aria-live="polite">
        Showing {visible.length} of {employees.length} people
      </p>

      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No employees match your filters"
            description="Try a different search or clear the filters."
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <EmployeesTable
            employees={visible.slice(0, count)}
            warehouses={warehouses}
            onEditAccess={setAccessTarget}
            onResend={(employee) =>
              toast.success("Invitation sent again", {
                description: `${employee.email} has ${invitationValidDays} more days.`,
              })
            }
            onCancelInvitation={(employee) => {
              setEmployees((current) => current.filter((item) => item.id !== employee.id));
              toast.success("Invitation cancelled", { description: employee.email });
            }}
            onMakeInactive={setInactiveTarget}
            onMakeActive={(employee) => {
              update(employee.id, { status: "active" });
              toast.success("Account is active again", { description: employee.name });
            }}
          />
        )}
        <InfiniteScrollFooter
          shown={Math.min(count, visible.length)}
          total={visible.length}
          onLoadMore={showMore}
        />
      </div>

      <InviteEmployeeDialog
        open={isInviting}
        warehouses={warehouses}
        existingEmails={employees.map((employee) => employee.email)}
        onInvite={handleInvite}
        onClose={() => setIsInviting(false)}
      />
      <EmployeeAccessDialog
        employee={accessTarget}
        warehouses={warehouses}
        onSave={handleSaveAccess}
        onClose={() => setAccessTarget(null)}
      />
      <DeactivateEmployeeDialog
        employee={inactiveTarget}
        onCancel={() => setInactiveTarget(null)}
        onConfirm={(employee) => {
          update(employee.id, { status: "inactive", openTasks: 0 });
          setInactiveTarget(null);
          toast.success("Account is now inactive", { description: employee.name });
        }}
      />
    </div>
  );
}

type TFilters = { query: string; role: string; status: string };

function filterEmployees(employees: TEmployee[], filters: TFilters) {
  const { query, role, status } = filters;
  const needle = query.trim().toLowerCase();

  return employees.filter((employee) => {
    if (
      status === "current"
        ? employee.status === "inactive"
        : status !== "all" && employee.status !== status
    )
      return false;
    if (role === "manager" && employee.role !== "manager") return false;
    if (role === "staff" && employee.role !== "staff") return false;
    if (role === "sr" && !(employee.role === "staff" && employee.takeSalesOrders)) return false;
    if (!needle) return true;
    return (
      employee.name.toLowerCase().includes(needle) || employee.email.toLowerCase().includes(needle)
    );
  });
}
