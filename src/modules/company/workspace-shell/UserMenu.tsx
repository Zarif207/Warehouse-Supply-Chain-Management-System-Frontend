"use client";

import { LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";
import { getInitials, roleLabels } from "./workspace-labels";
import { useWorkspaceSession } from "./WorkspaceSessionProvider";

// The avatar at the bottom of the rail.
export function UserMenu() {
  const { userName, role } = useWorkspaceSession();
  const signOut = useSignOut();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account of ${userName}`}
        className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-primary-soft text-micro text-primary-text"
      >
        {getInitials(userName)}
      </DropdownMenuTrigger>
      <DropdownMenuContent side="right" align="end">
        <DropdownMenuLabel>
          <span className="block text-caption font-semibold text-ink">{userName}</span>
          {roleLabels[role]}
        </DropdownMenuLabel>
        <DropdownMenuItem disabled={signOut.isPending} onSelect={() => signOut.mutate()}>
          <LogOut className="size-4" aria-hidden="true" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
