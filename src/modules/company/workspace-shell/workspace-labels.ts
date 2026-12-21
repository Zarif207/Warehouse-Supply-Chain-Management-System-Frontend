import type { TWorkspaceRole } from "./workspace-nav";

export const roleLabels: Record<TWorkspaceRole, string> = {
  owner: "Owner",
  manager: "Warehouse manager",
  staff: "Warehouse staff",
};

// Two letters for an avatar: "Demo Company" -> "DC".
export function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}
