"use client";

import { Plus } from "lucide-react";
import { useParams, usePathname } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { useSetupProgress } from "@/modules/company/onboarding/services/setup-progress.service.hooks";
import { ShellGreeting } from "@/modules/shared/app-shell/ShellGreeting";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

// The dashboard's greeting and main action stand in the top bar. An owner who is still setting up sees the checklist on the same address, which has its own title.
function useIsDashboard() {
  const { companySlug } = useParams<{ companySlug: string }>();
  const pathname = usePathname();
  const { role } = useWorkspaceSession();
  const setup = useSetupProgress();
  const isReady = role === "manager" || (role === "owner" && setup.isFinished);
  return isReady && pathname === `/workspace/${companySlug}/dashboard`;
}

export function Greeting() {
  const { userName } = useWorkspaceSession();
  if (!useIsDashboard()) return null;

  return <ShellGreeting name={userName} />;
}

export function NewOrderButton() {
  const { activeCompany } = useWorkspaceSession();
  if (!useIsDashboard()) return null;

  return (
    <BaseButton asChild size="sm" className="max-md:hidden">
      <Link href={`/workspace/${activeCompany.slug}/purchase-orders/new`}>
        <Plus aria-hidden="true" />
        New purchase order
      </Link>
    </BaseButton>
  );
}
