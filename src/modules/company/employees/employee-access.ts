import { formatBdt } from "@/lib/formatNumber";
import { isNumberAtLeast } from "@/lib/validation";
import type { TAccess, TEmployee, TEmployeeRole } from "./employees.types";

export const roleLabels: Record<TEmployeeRole, string> = {
  manager: "Warehouse manager",
  staff: "Warehouse staff",
};

// The form keeps the limit as text so the field can be empty while the user types.
export type TAccessDraft = Omit<TAccess, "approvalLimit"> & { approvalLimit: string };
export type TAccessErrors = Partial<Record<"warehouseIds" | "approvalLimit", string>>;

export function toAccessDraft(access?: TAccess): TAccessDraft {
  return {
    role: access?.role ?? "staff",
    warehouseIds: access?.warehouseIds ?? [],
    takeSalesOrders: access?.takeSalesOrders ?? false,
    approvePurchaseOrders: access?.approvePurchaseOrders ?? false,
    approvalLimit: String(access?.approvalLimit ?? 0),
  };
}

// Each permission belongs to one role, so a role change drops the permission of the other role.
export function fromAccessDraft(draft: TAccessDraft): TAccess {
  const isManager = draft.role === "manager";
  const approves = isManager && draft.approvePurchaseOrders;
  return {
    role: draft.role,
    warehouseIds: draft.warehouseIds,
    takeSalesOrders: !isManager && draft.takeSalesOrders,
    approvePurchaseOrders: approves,
    approvalLimit: approves ? Number(draft.approvalLimit) : 0,
  };
}

export function validateAccess(draft: TAccessDraft) {
  const errors: TAccessErrors = {};
  if (draft.warehouseIds.length === 0) errors.warehouseIds = "Choose at least one warehouse.";
  if (
    draft.role === "manager" &&
    draft.approvePurchaseOrders &&
    !isNumberAtLeast(draft.approvalLimit, 1)
  ) {
    errors.approvalLimit = "Enter the highest amount this manager can approve.";
  }
  return errors;
}

export function describeRole(employee: TEmployee) {
  if (employee.role === "staff" && employee.takeSalesOrders) return "Staff · SR, adds shops";
  if (employee.role === "manager" && employee.approvePurchaseOrders) {
    return `Manager · approves POs up to ${formatBdt(employee.approvalLimit)}`;
  }
  return employee.role === "manager" ? "Manager" : "Staff";
}
