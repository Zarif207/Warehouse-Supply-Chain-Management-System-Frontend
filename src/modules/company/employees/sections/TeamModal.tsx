"use client";

import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { invitationValidDays, type TGrantableRole, type TInvitedMember } from "../employees.types";
import { InviteForm } from "./InviteForm";
import { InviteLink } from "./InviteLink";

export type TTeamModal =
  | { kind: "invite"; role?: TGrantableRole; warehouseId?: string }
  | { kind: "link"; invitationId: string; name: string; email: string }
  | null;

type TTeamModalProps = {
  modal: TTeamModal;
  base: string;
  companyName: string;
  invited: TInvitedMember | null;
  // A new link is being made for an invited person.
  isMakingLink: boolean;
  onInvited: (member: TInvitedMember) => void;
  onRetryLink: (invitationId: string) => void;
  onClose: () => void;
};

export function TeamModal(props: TTeamModalProps) {
  const { modal, base, companyName, invited, isMakingLink, onInvited, onRetryLink, onClose } =
    props;
  const resent = modal?.kind === "link" ? modal : null;
  const preset = modal?.kind === "invite" ? modal : null;

  return (
    <MultipageModal
      open={modal !== null}
      onOpenChange={(open) => !open && onClose()}
      initialPageId={resent ? "link" : "form"}
    >
      <MultipageModal.Page
        id="form"
        title="Invite someone"
        description={`They get an email with a link that works for ${invitationValidDays} days.`}
        size="lg"
      >
        <InviteForm
          base={base}
          role={preset?.role}
          warehouseId={preset?.warehouseId}
          onInvited={onInvited}
        />
      </MultipageModal.Page>
      <MultipageModal.Page id="link" title="Invitation link" hideHeader isFinal>
        <InviteLink
          companyName={companyName}
          person={invited ?? resent}
          invited={invited}
          isMakingLink={isMakingLink}
          onRetry={resent ? () => onRetryLink(resent.invitationId) : undefined}
        />
      </MultipageModal.Page>
    </MultipageModal>
  );
}
