"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { DashboardHomeLayout } from "@/modules/company/dashboard/DashboardHomeLayout";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { AssistantDrawer } from "./AssistantDrawer";

export function AssistantHomeLayout(props: { params: Promise<{ companySlug: string }> }) {
  void props;
  const { activeCompany, role } = useWorkspaceSession();
  const [open, setOpen] = useState(true);
  const router = useRouter();
  const dashboard = `/workspace/${activeCompany.slug}/dashboard`;
  if (role === "staff") return <AccessDenied backHref={dashboard} />;
  return (
    <>
      <DashboardHomeLayout />
      <AssistantDrawer
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) router.replace(dashboard);
        }}
      />
    </>
  );
}
