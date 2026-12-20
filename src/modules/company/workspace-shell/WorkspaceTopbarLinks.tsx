"use client";

import { Bell, Sparkles } from "lucide-react";
import { useParams } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { useUnreadCount } from "@/modules/shared/session/services/session.service.hooks";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";
import type { TWorkspaceRole } from "./workspace-nav";

type TWorkspaceTopbarLinksProps = {
  role: TWorkspaceRole;
};

// Ask AI and the alerts bell are for owner and manager only (PRD roles table).
export function WorkspaceTopbarLinks(props: TWorkspaceTopbarLinksProps) {
  const { role } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const base = `/workspace/${companySlug}`;
  const { activeCompany } = useWorkspaceSession();
  const unread = useUnreadCount({ companyId: activeCompany.id, role }).data?.unread ?? 0;

  if (role === "staff") return null;

  return (
    <>
      <Button asChild variant="secondary" size="sm" className="hidden sm:inline-flex">
        <Link href={`${base}/ai-assistant`} prefetch={false}>
          <Sparkles aria-hidden="true" />
          Ask AI
        </Link>
      </Button>
      <Button
        asChild
        variant="icon"
        size="icon"
        aria-label={unread > 0 ? `Alerts, ${unread} unread` : "Alerts"}
        className="relative"
      >
        <Link href={`${base}/alerts`} prefetch={false}>
          <Bell aria-hidden="true" />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex min-w-4 items-center justify-center rounded-full bg-error-strong px-1 text-micro text-on-primary">
              {unread}
            </span>
          )}
        </Link>
      </Button>
    </>
  );
}
