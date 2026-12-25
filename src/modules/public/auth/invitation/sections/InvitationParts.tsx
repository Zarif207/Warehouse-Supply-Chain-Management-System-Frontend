"use client";

import { Lock, Mail } from "lucide-react";
import { TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Skeleton } from "@/components/ui/skeleton";
import { useLeaveAccount } from "../services/invitation.service.hooks";

// The pieces both invitations share: the team one (2.7) and the supplier one (18.1).

export function Notice(props: { title: string; message: string }) {
  const { title, message } = props;
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-3xl font-bold text-balance">{title}</h1>
      <p className="text-body-md text-muted">{message}</p>
    </div>
  );
}

export function OtherAccount(props: { signedInEmail: string; invitedEmail: string }) {
  const { signedInEmail, invitedEmail } = props;
  const leave = useLeaveAccount();

  return (
    <>
      <p role="alert" className="rounded-md bg-warning-soft px-4 py-3 text-body-sm text-warning">
        You are signed in as {signedInEmail}. Only {invitedEmail} can accept this invitation.
      </p>
      <BaseButton
        size="lg"
        variant="secondary"
        className="w-full"
        isLoading={leave.isPending}
        onClick={() => leave.mutate()}
      >
        Log out and try again
      </BaseButton>
    </>
  );
}

// The invited address cannot be changed.
export function LockedEmail(props: { email: string }) {
  const { email } = props;
  return (
    <TextField
      label="Email"
      icon={Mail}
      type="email"
      autoComplete="username"
      hint="The invitation is for this address only"
      value={email}
      readOnly
      tabIndex={-1}
      onChange={() => undefined}
      end={<Lock className="mr-3 size-4 shrink-0 text-muted" aria-hidden="true" />}
    />
  );
}

export function InvitationSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-14 rounded-full" />
      <Skeleton className="h-14 rounded-full" />
    </div>
  );
}
