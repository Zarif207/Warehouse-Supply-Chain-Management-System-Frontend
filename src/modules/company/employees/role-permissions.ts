// What each role can do, from the PRD "Roles and permissions" table. Shown to the owner as a reference.
// The backend enforces these rules; this table only explains them.
export const rolePermissionColumns = ["Owner", "Manager", "Staff", "Supplier"] as const;

export type TRolePermission = {
  label: string;
  // One value per column in rolePermissionColumns.
  values: [string, string, string, string];
};

export const rolePermissions: TRolePermission[] = [
  {
    label: "Create warehouses, invite employees, change the plan",
    values: ["Yes", "No", "No", "No"],
  },
  { label: "Create purchase orders", values: ["Yes", "Yes", "No", "No"] },
  {
    label: "Approve purchase orders",
    values: ["Yes", "With permission, up to a set amount", "No", "No"],
  },
  {
    label: "Accept or decline purchase orders",
    values: ["For a supplier without login", "For a supplier without login", "No", "Yes"],
  },
  {
    label: "Receive, store, pick, pack and deliver",
    values: ["Yes", "Yes", "Yes", "No"],
  },
  {
    label: "Enter sales orders",
    values: ["Yes", "Yes", 'With "Take sales orders" (SR)', "No"],
  },
  { label: "Confirm sales orders, give discounts", values: ["Yes", "Yes", "No", "No"] },
  { label: "Approve stock corrections", values: ["Yes", "Yes", "No", "No"] },
];
