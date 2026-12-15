import {
  AlertTriangle,
  ArrowLeftRight,
  BarChart3,
  Boxes,
  ClipboardCheck,
  ClipboardList,
  LayoutDashboard,
  ListChecks,
  type LucideIcon,
  Package,
  PackageCheck,
  PackageOpen,
  Send,
  Settings,
  ShoppingCart,
  Sparkles,
  Store,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";

// Roles that use the company workspace. Suppliers use the separate /portal group.
export type TWorkspaceRole = "owner" | "manager" | "staff";
export type TStaffPermission = "take-sales-orders";

export type TWorkspaceNavItem = {
  label: string;
  // Path segment after /workspace/[companySlug]/
  segment: string;
  icon: LucideIcon;
  roles: TWorkspaceRole[];
  // Staff see the item only when the owner turned this permission on (an SR is staff with it).
  staffPermission?: TStaffPermission;
};

export type TWorkspaceNavGroup = {
  label: string;
  items: TWorkspaceNavItem[];
};

const ALL: TWorkspaceRole[] = ["owner", "manager", "staff"];
const MANAGEMENT: TWorkspaceRole[] = ["owner", "manager"];

// Visibility follows the PRD "Roles and permissions" table. This only shapes the menu;
// the backend authorizes every request.
export const workspaceNav: TWorkspaceNavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", segment: "dashboard", icon: LayoutDashboard, roles: ALL },
      { label: "My tasks", segment: "my-tasks", icon: ListChecks, roles: ["manager", "staff"] },
      { label: "Alerts", segment: "alerts", icon: AlertTriangle, roles: MANAGEMENT },
    ],
  },
  {
    label: "Catalog and partners",
    items: [
      { label: "Products", segment: "products", icon: Package, roles: MANAGEMENT },
      { label: "Suppliers", segment: "suppliers", icon: Truck, roles: MANAGEMENT },
      {
        label: "Shops",
        segment: "customers",
        icon: Store,
        roles: ["owner", "manager", "staff"],
        staffPermission: "take-sales-orders",
      },
    ],
  },
  {
    label: "Buying and receiving",
    items: [
      {
        label: "Purchase orders",
        segment: "purchase-orders",
        icon: ClipboardList,
        roles: MANAGEMENT,
      },
      { label: "Receiving", segment: "receiving", icon: PackageCheck, roles: ALL },
    ],
  },
  {
    label: "Selling and delivery",
    items: [
      {
        label: "Sales orders",
        segment: "sales-orders",
        icon: ShoppingCart,
        roles: ["owner", "manager", "staff"],
        staffPermission: "take-sales-orders",
      },
      { label: "Picking", segment: "picking", icon: ClipboardCheck, roles: ALL },
      { label: "Packing", segment: "packing", icon: PackageOpen, roles: ALL },
      { label: "Dispatch", segment: "dispatch", icon: Send, roles: ALL },
    ],
  },
  {
    label: "Stock",
    items: [
      { label: "Inventory", segment: "inventory", icon: Boxes, roles: ALL },
      { label: "Transfers", segment: "transfers", icon: ArrowLeftRight, roles: ALL },
      { label: "Stock counts", segment: "stock-adjustments", icon: ClipboardCheck, roles: ALL },
    ],
  },
  {
    label: "Insights",
    items: [
      { label: "Reports", segment: "reports", icon: BarChart3, roles: MANAGEMENT },
      { label: "AI assistant", segment: "ai-assistant", icon: Sparkles, roles: MANAGEMENT },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "Warehouses", segment: "warehouses", icon: Warehouse, roles: ["owner"] },
      { label: "Employees", segment: "employees", icon: Users, roles: ["owner"] },
      { label: "Settings", segment: "settings", icon: Settings, roles: ["owner"] },
    ],
  },
];

type TNavAccess = {
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
};

export function getVisibleNav(access: TNavAccess): TWorkspaceNavGroup[] {
  return workspaceNav
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => canSeeItem(item, access)),
    }))
    .filter((group) => group.items.length > 0);
}

function canSeeItem(item: TWorkspaceNavItem, access: TNavAccess) {
  const { role, permissions } = access;
  if (!item.roles.includes(role)) return false;
  if (role === "staff" && item.staffPermission) {
    return permissions.includes(item.staffPermission);
  }
  return true;
}
