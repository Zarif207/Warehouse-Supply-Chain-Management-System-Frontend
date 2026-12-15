"use client";

import { SidebarNav } from "@/components/navigation/SidebarNav";
import { platformNav } from "./platform-nav";

export function PlatformNav() {
  return <SidebarNav groups={platformNav} ariaLabel="Platform" />;
}
