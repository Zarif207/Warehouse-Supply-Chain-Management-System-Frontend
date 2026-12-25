"use client";

import { Ellipsis, LogOut } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/cn";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";
import { usePortalCompany } from "../portal-company";

export function PortalUserMenu(props: { isCompact?: boolean }) {
  const { isCompact = false } = props;
  const { me } = usePortalCompany();
  const signOut = useSignOut();
  const { name, email } = me.user;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account of ${name}`}
        className={cn(
          "flex min-w-0 cursor-pointer items-center gap-3 rounded-full text-left",
          !isCompact && "w-full p-1 hover:bg-surface-soft",
        )}
      >
        <Avatar name={name} />
        {isCompact ? null : (
          <>
            <span className="min-w-0 flex-1 truncate text-title-sm font-semibold">{name}</span>
            <Ellipsis className="size-4 shrink-0 text-muted" aria-hidden="true" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent side={isCompact ? "bottom" : "top"} align="end">
        <DropdownMenuLabel>
          <span className="block text-caption font-semibold text-ink">{name}</span>
          {email}
        </DropdownMenuLabel>
        <DropdownMenuItem disabled={signOut.isPending} onSelect={() => signOut.mutate()}>
          <LogOut className="size-4" aria-hidden="true" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
