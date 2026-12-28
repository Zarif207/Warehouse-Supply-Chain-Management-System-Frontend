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

type TAccountMenuProps = {
  name: string;
  initials: string;
  roleLabel: string;
};

// The account at the bottom of the sidebar.
export function AccountMenu(props: TAccountMenuProps) {
  const { name, initials, roleLabel } = props;
  const signOut = useSignOut();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account of ${name}`}
        className="flex w-full cursor-pointer items-center gap-2.5 border-t border-hairline-soft px-1 pt-3 text-left"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-micro text-primary-text">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-title-sm font-semibold">{name}</span>
          <span className="block truncate text-caption-sm text-muted">{roleLabel}</span>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start">
        <DropdownMenuLabel>
          <span className="block text-caption font-semibold text-ink">{name}</span>
          {roleLabel}
        </DropdownMenuLabel>
        <DropdownMenuItem disabled={signOut.isPending} onSelect={() => signOut.mutate()}>
          <LogOut className="size-4" aria-hidden="true" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
