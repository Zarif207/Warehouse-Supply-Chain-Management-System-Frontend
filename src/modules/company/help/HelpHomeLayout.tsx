"use client";

import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getHelpAnswers } from "./help-answers";
import { HelpSection } from "./sections/HelpSection";

// Every role can use help, also after the trial or the plan has ended.
export function HelpHomeLayout() {
  const { me, role, userName, activeCompany } = useWorkspaceSession();
  const companyName = activeCompany.name;

  return (
    <HelpSection
      answers={getHelpAnswers(role)}
      userId={me.user.id}
      userName={userName}
      companyName={companyName}
      isOwner={role === "owner"}
    />
  );
}
