import {
  ArrowLeftRight,
  Building2,
  ChartNoAxesCombined,
  ClipboardList,
  FileText,
  House,
  LayoutDashboard,
  LayoutList,
  History,
  type LucideIcon,
  Package,
  PackageCheck,
  Rows3,
  RotateCcw,
  ScanLine,
  ShoppingCart,
  Store,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";

// Roles that use the company workspace. Suppliers use the separate /portal group.
export type TWorkspaceRole = "owner" | "manager" | "staff";

export type TNavPage = {
  label: string;
  // Path after /workspace/[companySlug]/
  segment: string;
  icon: LucideIcon;
  roles: TWorkspaceRole[];
};

export type TNavArea = {
  key: "home" | "buying" | "selling" | "stock" | "company";
  label: string;
  icon: LucideIcon;
  pages: TNavPage[];
};

const ALL: TWorkspaceRole[] = ["owner", "manager", "staff"];
const MANAGEMENT: TWorkspaceRole[] = ["owner", "manager"];

// Only pages of the first build pass are listed (docs/planning/priority-plan.md); an area without a
// page is not shown. The menu only shapes the screen; the backend authorizes every request.
const workspaceAreas: TNavArea[] = [
  {
    key: "home",
    label: "Home",
    icon: House,
    pages: [
      { label: "Dashboard", segment: "dashboard", icon: LayoutDashboard, roles: ALL },
      { label: "My tasks", segment: "my-tasks", icon: ClipboardList, roles: ALL },
    ],
  },
  {
    key: "buying",
    label: "Buying",
    icon: ShoppingCart,
    pages: [
      {
        label: "Purchase orders",
        segment: "purchase-orders",
        icon: ClipboardList,
        roles: MANAGEMENT,
      },
      { label: "Arrivals", segment: "receiving", icon: PackageCheck, roles: ALL },
      { label: "Put on a shelf", segment: "receiving/putaway", icon: Rows3, roles: ALL },
      {
        label: "Reorder planner",
        segment: "reorder-planner",
        icon: ChartNoAxesCombined,
        roles: MANAGEMENT,
      },
      { label: "Suppliers", segment: "suppliers", icon: Truck, roles: MANAGEMENT },
    ],
  },
  {
    key: "selling",
    label: "Selling",
    icon: Store,
    pages: [
      { label: "Sales orders", segment: "sales-orders", icon: ClipboardList, roles: ALL },
      { label: "Pick and pack", segment: "picking", icon: PackageCheck, roles: ALL },
      { label: "Dispatch", segment: "dispatch", icon: Truck, roles: ALL },
      { label: "Invoices", segment: "invoices", icon: FileText, roles: ALL },
      { label: "Shops and dues", segment: "customers", icon: Store, roles: ALL },
    ],
  },
  {
    key: "stock",
    label: "Stock",
    icon: Package,
    pages: [
      { label: "Products", segment: "products", icon: Package, roles: ALL },
      { label: "Inventory", segment: "inventory", icon: Rows3, roles: MANAGEMENT },
      {
        label: "Stock movements",
        segment: "inventory/movements",
        icon: History,
        roles: MANAGEMENT,
      },
      { label: "Batches", segment: "batches", icon: Package, roles: MANAGEMENT },
      { label: "Transfers", segment: "transfers", icon: ArrowLeftRight, roles: ALL },
      { label: "Stock counts", segment: "stock-adjustments", icon: ClipboardList, roles: ALL },
      { label: "Returns", segment: "returns", icon: RotateCcw, roles: MANAGEMENT },
    ],
  },
  {
    key: "company",
    label: "Company",
    icon: Building2,
    pages: [
      { label: "Warehouses", segment: "warehouses", icon: Warehouse, roles: MANAGEMENT },
      { label: "Team", segment: "employees", icon: Users, roles: MANAGEMENT },
    ],
  },
];

// The same page while the owner still has setup steps to do.
const setupPage: TNavPage = {
  label: "Get started",
  segment: "dashboard",
  icon: LayoutList,
  roles: ["owner"],
};

// The areas and pages a role may open.
export function getAreas(role: TWorkspaceRole, options: { showSetup: boolean }): TNavArea[] {
  return workspaceAreas
    .map((area) =>
      area.key === "home" && options.showSetup ? { ...area, pages: [setupPage] } : area,
    )
    .map((area) => ({ ...area, pages: area.pages.filter((page) => page.roles.includes(role)) }))
    .filter((area) => area.pages.length > 0);
}

// The page of a path such as "receiving/putaway"; the longest segment wins.
export function findActivePage(areas: TNavArea[], path: string) {
  let best: { area: TNavArea; page: TNavPage } | null = null;
  for (const area of areas) {
    for (const page of area.pages) {
      const isHit = path === page.segment || path.startsWith(`${page.segment}/`);
      if (isHit && page.segment.length > (best?.page.segment.length ?? 0)) best = { area, page };
    }
  }
  return best;
}

export type TPhoneItem = {
  label: string;
  // Where it leads.
  segment: string;
  icon: LucideIcon;
  // The pages during which it is highlighted.
  segments: string[];
};

// The bottom bar of a phone, before "More".
export function getPhoneItems(role: TWorkspaceRole, areas: TNavArea[]): TPhoneItem[] {
  if (role === "staff") {
    const staffItem = (label: string, segment: string, icon: LucideIcon) => ({
      label,
      segment,
      icon,
      segments: [segment],
    });
    return [
      staffItem("Home", "dashboard", LayoutDashboard),
      staffItem("Tasks", "my-tasks", ClipboardList),
      staffItem("Scan", "scan", ScanLine),
      staffItem("Deliver", "dispatch", Truck),
    ];
  }
  return areas
    .filter((area) => area.key !== "company")
    .slice(0, 4)
    .map((area) => ({
      label: area.label,
      segment: area.pages[0].segment,
      icon: area.icon,
      segments: area.pages.map((page) => page.segment),
    }));
}

// Each role lands on its own dashboard at the shared address.
export function getStartSegment(role: TWorkspaceRole) {
  const starts: Record<TWorkspaceRole, string> = {
    owner: "dashboard",
    manager: "dashboard",
    staff: "dashboard",
  };
  return starts[role];
}
