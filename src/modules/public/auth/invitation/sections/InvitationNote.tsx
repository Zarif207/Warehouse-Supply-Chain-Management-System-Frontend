"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";
import { useInvitationLookup } from "../services/invitation.service.hooks";
import { useInvitationToken } from "../useInvitationToken";

// Who is inviting: on the picture on a wide screen, above the card on a narrow one.
export function InvitationNote(props: { className?: string }) {
  const { className } = props;
  const { token, ready } = useInvitationToken();
  const lookup = useInvitationLookup(token);

  if (!ready || (token !== null && lookup.isPending)) {
    return (
      <div className={cn("flex items-center gap-4", className)} aria-busy="true">
        <Skeleton className="size-13 rounded-md" />
        <Skeleton className="h-10 w-48" />
      </div>
    );
  }
  if (!lookup.data) {
    return (
      <p className={cn("text-title-md text-ink", className)}>Order, receive, sell and collect.</p>
    );
  }

  const { companyName } = lookup.data;
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span
        aria-hidden="true"
        className="flex size-13 shrink-0 items-center justify-center rounded-md bg-ink text-title-md text-canvas"
      >
        {getInitials(companyName)}
      </span>
      <p className="min-w-0">
        <span className="block truncate text-title-md text-ink">{companyName}</span>
        <span className="text-body-sm text-muted">is waiting for you</span>
      </p>
    </div>
  );
}
