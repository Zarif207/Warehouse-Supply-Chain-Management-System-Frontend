"use client";

import { AccessDenied } from "@/components/AccessDenied";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { OnboardingSection } from "./sections/OnboardingSection";

// First steps after registration. The page has no sidebar, because the workspace is still empty.
export function OnboardingHomeLayout() {
  const { role, activeCompany } = useWorkspaceSession();
  const base = `/workspace/${activeCompany.slug}`;

  return (
    <div className="flex min-h-dvh flex-col bg-surface-soft">
      {role !== "owner" ? (
        <AccessDenied className="m-auto" backHref={`${base}/dashboard`} />
      ) : (
        <OnboardingSection companyName={activeCompany.name} base={base} />
      )}
    </div>
  );
}
