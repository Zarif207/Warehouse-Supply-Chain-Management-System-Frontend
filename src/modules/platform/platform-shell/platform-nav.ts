import { Building2, CreditCard, LayoutDashboard } from "lucide-react";
import type { TSidebarNavGroup } from "@/components/navigation/SidebarNav";

// Only routes that exist are listed. Problem reports and system health join when their features start.
// The Platform Admin manages companies and plans and never touches a company's stock or orders.
export const platformNav: TSidebarNavGroup[] = [
  {
    label: "Platform",
    items: [
      { label: "Dashboard", href: "/platform/dashboard", icon: LayoutDashboard },
      { label: "Companies", href: "/platform/companies", icon: Building2 },
      { label: "Plans", href: "/platform/plans", icon: CreditCard },
    ],
  },
];
