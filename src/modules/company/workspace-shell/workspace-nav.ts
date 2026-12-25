import {
  Building2,
  ClipboardList,
  FileText,
  House,
  LayoutList,
  type LucideIcon,
  Package,
  PackageCheck,
  Rows3,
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
    pages: [{ label: "Get started", segment: "dashboard", icon: LayoutList, roles: ["owner"] }],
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
    pages: [{ label: "Products", segment: "products", icon: Package, roles: ALL }],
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

// The areas and pages a role may open. "Get started" leaves the menu once the setup is finished.
export function getAreas(role: TWorkspaceRole, options: { showSetup: boolean }): TNavArea[] {
  return workspaceAreas
    .filter((area) => area.key !== "home" || options.showSetup)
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
      staffItem("Receive", "receiving", PackageCheck),
      staffItem("Shelves", "receiving/putaway", Rows3),
      staffItem("Pick", "picking", ClipboardList),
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

// Where each role lands until the dashboards are built. The owner's page moves on by itself once
// the setup is finished.
export function getStartSegment(role: TWorkspaceRole) {
  if (role === "owner") return "dashboard";
  return role === "manager" ? "purchase-orders" : "receiving";
}
