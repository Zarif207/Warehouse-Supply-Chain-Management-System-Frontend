import { House, ReceiptText, Wallet } from "lucide-react";

// Only screens that are built are listed.
export const portalNavItems = [
  { label: "Home", short: "Home", href: "/portal/dashboard", icon: House },
  { label: "Purchase orders", short: "Orders", href: "/portal/purchase-orders", icon: ReceiptText },
  { label: "Money owed", short: "Money", href: "/portal/payments", icon: Wallet },
];
