"use client";

import { Bell, CircleHelp, Sparkles } from "lucide-react";
import { useParams, usePathname } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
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
          <Button asChild variant="icon" size="icon" aria-label="Alerts">
            <Link href={`${base}/alerts`} prefetch={false}>
              <Bell aria-hidden="true" />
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
