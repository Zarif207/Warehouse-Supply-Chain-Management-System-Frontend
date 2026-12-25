import type { TStatusTone } from "@/components/status/StatusPill";
import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type { TMember, TMemberRole } from "./employees.types";

export const memberRoleLabels: Record<TMemberRole, string> = {
  OWNER: "Owner",
  MANAGER: "Warehouse manager",
  STAFF: "Warehouse staff",
};

const shortRoles: Record<TMemberRole, string> = {
  OWNER: "Owner",
  MANAGER: "Manager",
  STAFF: "Staff",
};

export function describePlace(member: TMember) {
  const places =
    member.role === "OWNER"
      ? "All warehouses"
      : member.warehouses.map((warehouse) => warehouse.name).join(", ") || "No warehouse";
  return `${shortRoles[member.role]}, ${places}`;
}

export function worksIn(member: TMember) {
  if (member.role === "OWNER") return "All warehouses";
  return (
    member.warehouses.map((warehouse) => `${warehouse.name} (${warehouse.code})`).join(", ") ||
    "No warehouse"
  );
}

// The pill of a person who is not simply active.
export function memberPill(member: TMember): { label: string; tone: TStatusTone } | null {
  if (member.status === "INACTIVE") return { label: "Inactive", tone: "neutral" };
  if (member.status !== "INVITED") return null;
  const invitation = member.invitation;
  const isExpired =
    invitation?.status === "EXPIRED" ||
    (invitation !== null && Date.parse(invitation.expiresAt) < Date.now());
  return isExpired ? { label: "Expired", tone: "problem" } : { label: "Invited", tone: "waiting" };
}

export function lastActiveLabel(iso: string | null) {
  if (!iso) return "Not yet";
  const minutes = Math.floor((Date.now() - Date.parse(iso)) / 60_000);
  if (minutes < 5) return "Now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  return hours < 48 ? "Yesterday" : formatDate(iso);
}

export function approvalLabel(member: TMember) {
  if (member.role === "OWNER") return "Yes, any amount";
  if (member.role === "STAFF") return "No, only managers can";
  if (!member.canApprovePo) return "No";
  return member.approvalLimitAmount
    ? `Yes, up to ${formatMoney(member.approvalLimitAmount)}`
    : "Yes";
}

// The short list of screen 4.1, from the PRD table "Roles and permissions".
export function abilities(member: TMember): string[] {
  if (member.role === "OWNER") {
    return [
      "Create warehouses and invite people",
      "Make and approve purchase orders",
      "Confirm sales orders and give discounts",
      "See every warehouse",
      "Record money from shops",
      "Decide on damaged goods",
    ];
  }
  if (member.role === "MANAGER") {
    return [
      "Make purchase orders",
      "Add products, suppliers and shops",
      "Confirm sales orders and give discounts",
      "Receive, pick, pack and deliver",
      "Record money from shops",
      "Approve stock corrections",
    ];
  }
  return [
    "Receive and check deliveries",
    "Put goods on shelves",
    "Pick, pack and deliver",
    "Count stock",
    ...(member.isSalesRep ? ["Enter orders from shops", "Record money from shops"] : []),
    ...(member.canAddShops ? ["Add shops"] : []),
  ];
}
