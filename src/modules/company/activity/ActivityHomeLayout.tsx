"use client";

import { AccessDenied } from "@/components/AccessDenied";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { demoToday, getDemoActivity } from "./activity.demo";
import { ActivitySection } from "./sections/ActivitySection";

export function ActivityHomeLayout() {
  const { role, activeCompany } = useWorkspaceSession();
  if (role === "staff") {
    return <AccessDenied backHref={`/workspace/${activeCompany.slug}/dashboard`} />;
  }
  return <ActivitySection entries={getDemoActivity(role)} today={demoToday} />;
}
