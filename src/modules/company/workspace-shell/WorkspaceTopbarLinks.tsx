"use client";

import { Bell, Sparkles } from "lucide-react";
import { useParams } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import type { TWorkspaceRole } from "./workspace-nav";

type TWorkspaceTopbarLinksProps = {
  role: TWorkspaceRole;
};

// Ask AI and the alerts bell are for owner and manager only (PRD roles table).
export function WorkspaceTopbarLinks(props: TWorkspaceTopbarLinksProps) {
  const { role } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const base = `/workspace/${companySlug}`;

  if (role === "staff") return null;

  return (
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
  );
}
