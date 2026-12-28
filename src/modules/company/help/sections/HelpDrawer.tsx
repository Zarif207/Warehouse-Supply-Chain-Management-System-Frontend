"use client";
import { CircleHelp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import { getHelpAnswers } from "../help-answers";
import { HelpSection } from "./HelpSection";

export function HelpDrawer() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { me, role, userName, activeCompany } = useWorkspaceSession();
  const fromPage = pathname.replace(`/workspace/${activeCompany.slug}`, "");
  return (
    <>
      <BaseButton variant="secondary" size="sm" aria-label="Help" onClick={() => setOpen(true)}>
        <CircleHelp aria-hidden="true" />
        <span className="hidden xl:inline">Help</span>
      </BaseButton>
      <Drawer open={open} onOpenChange={setOpen} initialPageId="help">
        <Drawer.Page
          id="help"
          title="Help and support"
          description="Find answers without leaving your work."
        >
          <Drawer.Body>
            <HelpSection
              fromPage={fromPage}
              answers={getHelpAnswers(role)}
              userId={me.user.id}
              userName={userName}
              companyName={activeCompany.name}
              isOwner={role === "owner"}
            />
          </Drawer.Body>
          <Drawer.Footer>
            <BaseButton variant="secondary" onClick={() => setOpen(false)}>
              Close
            </BaseButton>
          </Drawer.Footer>
        </Drawer.Page>
      </Drawer>
    </>
  );
}
