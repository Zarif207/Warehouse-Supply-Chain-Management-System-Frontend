"use client";

import { useEffect } from "react";
import { PictureFrame, YardFrame } from "../components/AuthFrames";
import { InvitationNote } from "./sections/InvitationNote";
import { savePendingInvitation } from "./pending-invitation";
import { InvitationSection } from "./sections/InvitationSection";
import { SupplierInvitation } from "./sections/SupplierInvitation";
import { useInvitationLookup } from "./services/invitation.service.hooks";
import { useInvitationToken } from "./useInvitationToken";

// One link for two people: a team member (2.7) and a supplier (18.1) get their own page shape.
export function InvitationHomeLayout() {
  const { token } = useInvitationToken();
  const lookup = useInvitationLookup(token);
  const invitation = lookup.data;
  const invitedEmail = invitation?.invitedEmail;

  // Logging in from another page then comes back here.
  useEffect(() => {
    if (token && invitedEmail) savePendingInvitation(token, invitedEmail);
  }, [token, invitedEmail]);

  if (token && invitation?.kind === "SUPPLIER") {
    return (
      <YardFrame
        headline="Their orders, your answer."
        line={`See what ${invitation.companyName} wants, promise a day, and follow what they owe you.`}
      >
        <SupplierInvitation token={token} invitation={invitation} />
      </YardFrame>
    );
  }
  return (
    <PictureFrame note={<InvitationNote />}>
      <InvitationSection />
    </PictureFrame>
  );
}
