import { formatMoney } from "@/lib/money";
import { isNumberAtLeast } from "@/lib/validation";
import type { TAccess, TGrantableRole, TMember, TMemberRole } from "./employees.types";

export const roleLabels: Record<TGrantableRole, string> = {
  MANAGER: "Warehouse manager",
  STAFF: "Warehouse staff",
};

// The form keeps the limit as text so the field can be empty while the user types.
export type TAccessDraft = Omit<TAccess, "approvalLimitAmount"> & { approvalLimitAmount: string };
export type TAccessErrors = Partial<Record<"warehouseIds" | "approvalLimitAmount", string>>;

export function toAccessDraft(member?: TMember): TAccessDraft {
  return {
    role: member && member.role !== "OWNER" ? member.role : "STAFF",
    warehouseIds: member?.warehouses.map((warehouse) => warehouse.id) ?? [],
    canApprovePo: member?.canApprovePo ?? false,
    approvalLimitAmount: member?.approvalLimitAmount ?? "",
    isSalesRep: member?.isSalesRep ?? false,
    canAddShops: member?.canAddShops ?? false,
  };
}

export function fromAccessDraft(draft: TAccessDraft): TAccess {
  return {
    ...draft,
    approvalLimitAmount: draft.canApprovePo ? Number(draft.approvalLimitAmount).toFixed(2) : null,
  };
}

export function validateAccess(draft: TAccessDraft) {
  const errors: TAccessErrors = {};
  if (draft.warehouseIds.length === 0) errors.warehouseIds = "Choose at least one warehouse.";
  if (
    draft.role === "MANAGER" &&
    draft.canApprovePo &&
    !isNumberAtLeast(draft.approvalLimitAmount, 1)
  ) {
    errors.approvalLimitAmount = "Enter the highest amount this manager can approve.";
  }
  return errors;
}

const ownerLabel: Record<TMemberRole, string> = {
  OWNER: "Owner",
  MANAGER: "Manager",
  STAFF: "Staff",
};

export function describeRole(member: TMember) {
  if (member.role === "STAFF" && (member.isSalesRep || member.canAddShops)) {
    const extras = [member.isSalesRep && "SR", member.canAddShops && "adds shops"].filter(Boolean);
    return `Staff · ${extras.join(", ")}`;
  }
  if (member.role === "MANAGER" && member.canApprovePo && member.approvalLimitAmount) {
    return `Manager · approves POs up to ${formatMoney(member.approvalLimitAmount)}`;
  }
  return ownerLabel[member.role];
}
