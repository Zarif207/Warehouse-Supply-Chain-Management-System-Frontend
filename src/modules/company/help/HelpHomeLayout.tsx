"use client";

import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getHelpAnswers } from "./help-answers";
import { getDemoReports } from "./help.demo";
import { HelpSection } from "./sections/HelpSection";

// Every role can use help, also after the trial or the plan has ended.
export function HelpHomeLayout() {
  const { role, userName, activeCompany } = useWorkspaceSession();
  const companyName = activeCompany.name;

  return (
    <HelpSection
      answers={getHelpAnswers(role)}
      initialReports={getDemoReports(role, userName, companyName)}
      userName={userName}
      companyName={companyName}
      isOwner={role === "owner"}
    />
  );
}
