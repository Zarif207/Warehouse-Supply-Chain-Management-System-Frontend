"use client";

import { Bell, CircleHelp, Sparkles } from "lucide-react";
import { useParams, usePathname } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { useUnreadCount } from "@/modules/shared/session/services/session.service.hooks";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";
import type { TWorkspaceRole } from "./workspace-nav";

type TWorkspaceTopbarLinksProps = {
  role: TWorkspaceRole;
};

// Ask AI and the alerts bell are for owner and manager only (PRD roles table). Help is for everyone.
export function WorkspaceTopbarLinks(props: TWorkspaceTopbarLinksProps) {
  const { role } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const pathname = usePathname();
  const base = `/workspace/${companySlug}`;
  const { activeCompany } = useWorkspaceSession();
  const unread = useUnreadCount({ companyId: activeCompany.id, role }).data?.unread ?? 0;

  // A problem report saves the page where the user pressed Help.
  const from = pathname.slice(base.length);
  const helpHref = from && from !== "/help" ? `${base}/help?from=${from}` : `${base}/help`;

  return (
    <>
      {role !== "staff" && (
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
      )}
      <Button asChild variant="icon" size="icon" aria-label="Help">
        <Link href={helpHref} prefetch={false}>
          <CircleHelp aria-hidden="true" />
        </Link>
      </Button>
    </>
  );
}
