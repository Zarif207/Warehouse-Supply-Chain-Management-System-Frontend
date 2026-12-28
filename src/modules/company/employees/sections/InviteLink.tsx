"use client";

import { Check } from "lucide-react";
import { ShareLink } from "@/components/ShareLink";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/reusable-components/modal/multipage-modal/provider/MultipageModalContext";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/formatDate";
import type { TInvitedMember } from "../employees.types";

type TInviteLinkProps = {
  companyName: string;
  person: { name: string; email: string } | null;
  invited: TInvitedMember | null;
  isMakingLink: boolean;
  // Only when a new link was asked for an invited person.
  onRetry?: () => void;
};

export function InviteLink(props: TInviteLinkProps) {
  const { companyName, person, invited, isMakingLink, onRetry } = props;
  const { close } = useMultipageModalSelector();

  return (
    <MultipageModal.Body className="items-center py-8 text-center">
      <span
        className={`flex size-18 items-center justify-center rounded-full ${invited ? "bg-success-soft text-success" : "bg-surface-soft text-muted"}`}
      >
        <Check className="size-8" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <h2 className="text-display-xl text-balance">
          {isMakingLink
            ? "Making a new invitation"
            : invited && person
              ? `${person.name} is invited`
              : "Invitation"}
        </h2>
        {invited || isMakingLink ? (
          <p className="text-body-md text-pretty text-muted">
            {isMakingLink
              ? "Waiting for a new link."
              : `An email is on its way to ${person?.email}. If it does not arrive, send this link yourself.`}
          </p>
        ) : (
          <p className="text-body-md text-muted">The link was shown once.</p>
        )}
      </div>

      {isMakingLink ? (
        <Skeleton className="h-14 w-full rounded-full" aria-busy="true" />
      ) : invited ? (
        <ShareLink
          url={invited.inviteUrl}
          message={`Join ${companyName} on StockFlow: ${invited.inviteUrl}`}
          note={
            <>
              {invited.invitation
                ? `Works until ${formatDate(invited.invitation.expiresAt)}. `
                : ""}
              The link shows only once; you can make a new one at any time.
            </>
          }
        />
      ) : onRetry ? (
        <BaseButton className="w-full" onClick={onRetry}>
          Make a new one
        </BaseButton>
      ) : null}

      <BaseButton variant="secondary" className="w-full" onClick={close}>
        Done
      </BaseButton>
    </MultipageModal.Body>
  );
}
