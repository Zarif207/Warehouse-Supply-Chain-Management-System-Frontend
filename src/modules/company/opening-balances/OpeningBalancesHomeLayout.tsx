"use client";

import { AccessDenied } from "@/components/AccessDenied";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getDemoOpeningData } from "./opening-balances.demo";
import { OpeningBalancesSection } from "./sections/OpeningBalancesSection";

export function OpeningBalancesHomeLayout() {
  const { role, activeCompany } = useWorkspaceSession();
  if (role === "staff") {
    return <AccessDenied backHref={`/workspace/${activeCompany.slug}/dashboard`} />;
  }
  return <OpeningBalancesSection data={getDemoOpeningData(role)} />;
}
