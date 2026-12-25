"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { ErrorState } from "@/components/ErrorState";
import { FormError } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { getHomeRoute } from "@/modules/shared/session/home-route";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import type { TInvitationLookup } from "@/types/session/invitation.types";
import { clearPendingInvitation } from "../pending-invitation";
import { useAcceptInvitation, useInvitationLookup } from "../services/invitation.service.hooks";
import { useInvitationToken } from "../useInvitationToken";
import { InvitationNote } from "./InvitationNote";
import { InvitationSkeleton, Notice, OtherAccount } from "./InvitationParts";
import { SignInChoices } from "./SignInChoices";

// Screen 2.7.
export function InvitationSection() {
  const { token, ready } = useInvitationToken();
  const lookup = useInvitationLookup(token);
  const me = useMe({ skipAuthRedirect: true });
  const isGone = isApiError(lookup.error) && lookup.error.kind === "not-found";

  useEffect(() => {
    if (isGone) clearPendingInvitation();
  }, [isGone]);

  if (!ready) return <InvitationSkeleton />;
  if (token === null) {
    return (
      <Notice
        title="Open the link from your email again"
        message="This page works only from the link in the invitation."
      />
    );
  }
  if (lookup.isError) {
    if (isApiError(lookup.error) && lookup.error.status === 410) {
      return <Notice title="This invitation has ended" message="Ask the company for a new one." />;
    }
    if (isGone) {
      return (
        <Notice
          title="This link is not valid"
          message="It was used already or replaced. Ask the company for a new one."
        />
      );
    }
    return <ErrorState message={lookup.error.message} onRetry={() => lookup.refetch()} />;
  }
  if (lookup.isPending || me.isPending) return <InvitationSkeleton />;

  const invitation = lookup.data;
  const signedInEmail = me.data?.user.email;
  const isInvitee = signedInEmail?.toLowerCase() === invitation.invitedEmail.toLowerCase();

  return (
    <>
      <InvitationNote className="rounded-lg border border-hairline p-4 lg:hidden" />
      <div className="flex flex-col gap-2">
        <p className="text-title-sm text-primary">Invitation</p>
        <h1 className="text-3xl font-bold text-balance break-words sm:text-4xl">
          Welcome to {invitation.companyName}
        </h1>
      </div>
      <dl className="divide-y divide-hairline-soft rounded-md border border-hairline px-5">
        <Fact label="Invited address">{invitation.invitedEmail}</Fact>
        <Fact label="Works until">{formatDate(invitation.expiresAt)}</Fact>
        <Fact label="You will need">{isInvitee ? "One click" : "A password"}</Fact>
      </dl>
      <SmoothResizeWrapper>
        <div className="-m-1 flex flex-col gap-3 p-1">
          {!signedInEmail ? (
            <SignInChoices email={invitation.invitedEmail} />
          ) : isInvitee ? (
            <JoinButton token={token} invitation={invitation} />
          ) : (
            <OtherAccount signedInEmail={signedInEmail} invitedEmail={invitation.invitedEmail} />
          )}
        </div>
      </SmoothResizeWrapper>
      <p className="text-body-sm text-muted">
        Not for you? Close this page. Nothing happens until you accept.
      </p>
    </>
  );
}

function JoinButton(props: { token: string; invitation: TInvitationLookup }) {
  const { token, invitation } = props;
  const router = useRouter();
  const accept = useAcceptInvitation();

  const join = () => {
    accept.mutate(token, {
      onSuccess: ({ accepted, me }) => {
        clearPendingInvitation();
        router.replace(accepted.kind === "SUPPLIER" ? "/portal/dashboard" : getHomeRoute(me));
      },
    });
  };

  return (
    <>
      <FormError message={accept.isError ? accept.error.message : ""} />
      <BaseButton
        size="lg"
        className="w-full"
        isLoading={accept.isPending || accept.isSuccess}
        onClick={join}
      >
        Join {invitation.companyName}
        <ArrowRight aria-hidden="true" />
      </BaseButton>
    </>
  );
}

function Fact(props: { label: string; children: ReactNode }) {
  const { label, children } = props;
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-4">
      <dt className="text-body-sm text-muted">{label}</dt>
      <dd className="min-w-0 text-body-sm font-semibold break-all">{children}</dd>
    </div>
  );
}
