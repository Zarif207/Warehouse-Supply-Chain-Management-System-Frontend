"use client";

import { Menu } from "lucide-react";
import { Suspense, useState } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { TStaffPermission, TWorkspaceRole } from "./workspace-nav";
import { WorkspaceNav, WorkspaceNavSkeleton } from "./WorkspaceNav";

type TMobileNavSheetProps = {
  role: TWorkspaceRole;
  permissions: TStaffPermission[];
};

export function MobileNavSheet(props: TMobileNavSheetProps) {
  const { role, permissions } = props;
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="icon" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <div className="flex h-16 shrink-0 items-center px-6">
          <Logo />
        </div>
        <SheetTitle className="sr-only">Workspace menu</SheetTitle>
        <SheetDescription>Navigate between workspace pages</SheetDescription>
        <div className="px-3 pb-6">
          <Suspense fallback={<WorkspaceNavSkeleton />}>
            <WorkspaceNav role={role} permissions={permissions} onNavigate={() => setOpen(false)} />
          </Suspense>
        </div>
      </SheetContent>
    </Sheet>
  );
}
