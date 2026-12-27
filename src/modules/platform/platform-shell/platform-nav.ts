import {
  Building2,
  CreditCard,
  LayoutDashboard,
  MessageSquareWarning,
  Server,
  Tags,
} from "lucide-react";
import type { TShellPage } from "@/modules/shared/app-shell/nav.types";

// What the top bar says on each list page. The dashboard greets instead, and a report names itself.
export const platformHeadings: Record<string, { title: string; line: string }> = {
  "/platform/companies": {
    title: "Companies",
    line: "You see their plan and access, never their stock or orders.",
  },
  "/platform/plans": {
    title: "Plans",
    line: "What a company pays each month and how far it can grow.",
  },
  "/platform/subscriptions": {
    title: "Subscriptions and trials",
    line: "Who is on the free trial, who pays, and when each trial ends.",
  },
  "/platform/problem-reports": {
    title: "Problem reports",
    line: "Reports from every company. You see what is in the report, never their stock or orders.",
  },
  "/platform/system": {
    title: "System",
    line: "The services StockFlow runs on and the settings for every company.",
  },
};

// Only routes that exist are listed. Segments follow /platform/.
// The Platform Admin manages companies and plans and never touches a company's stock or orders.
export const platformPages: TShellPage[] = [
  { label: "Dashboard", segment: "dashboard", icon: LayoutDashboard },
  { label: "Companies", segment: "companies", icon: Building2 },
  { label: "Plans", segment: "plans", icon: Tags },
  { label: "Subscriptions", segment: "subscriptions", icon: CreditCard },
  { label: "Problem reports", segment: "problem-reports", icon: MessageSquareWarning },
  { label: "System", segment: "system", icon: Server },
];
