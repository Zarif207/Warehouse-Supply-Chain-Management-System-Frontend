"use client";

import { AccessDenied } from "@/components/AccessDenied";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getStartSegment } from "@/modules/company/workspace-shell/workspace-nav";
import { FirstWarehouseSection } from "./sections/FirstWarehouseSection";
import { SetupHeader } from "./sections/SetupHeader";

// Screen 3.2. The page has no menu, because the workspace is still empty.
export function OnboardingHomeLayout() {
  const { role, activeCompany, userName } = useWorkspaceSession();
  const base = `/workspace/${activeCompany.slug}`;

  if (role !== "owner") {
    return (
      <AccessDenied
        className="min-h-dvh"
        message="Only the owner sets up the company."
        backHref={`${base}/${getStartSegment(role)}`}
      />
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-surface-soft">
      <SetupHeader at={1} userName={userName} />
      <FirstWarehouseSection base={base} />
    </div>
  );
}
