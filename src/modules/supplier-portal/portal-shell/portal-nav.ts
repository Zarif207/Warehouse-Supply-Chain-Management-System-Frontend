import { House, ReceiptText } from "lucide-react";

// Only screens that are built are listed; "Money owed" (18.6) joins with its screen.
export const portalNavItems = [
  { label: "Home", short: "Home", href: "/portal/dashboard", icon: House },
  { label: "Purchase orders", short: "Orders", href: "/portal/purchase-orders", icon: ReceiptText },
];
