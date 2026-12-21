"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { ErrorState } from "@/components/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import {
  useAcceptInvitation,
  useInvitationLookup,
} from "@/modules/public/auth/invitation/services/invitation.service.hooks";
import { getHomeRoute } from "@/modules/shared/session/home-route";
import { useMe, useSignOut } from "@/modules/shared/session/services/session.service.hooks";

const TOKEN_STORAGE_KEY = "stockflow.invitation-token";

// The invite link carries the token in the URL fragment, which browsers never send to a server. The
// page moves it into sessionStorage (so it survives sign-in) and removes it from the address bar and
// history straight away.
type TTokenState = { token: string | null; ready: boolean };
const SERVER_STATE: TTokenState = { token: null, ready: false };
let tokenState: TTokenState = SERVER_STATE;
const listeners = new Set<() => void>();

function readTokenFromLink() {
  const fromLink = new URLSearchParams(window.location.hash.slice(1)).get("token");
  if (fromLink) {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, fromLink);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  tokenState = { token: sessionStorage.getItem(TOKEN_STORAGE_KEY), ready: true };
  listeners.forEach((listener) => listener());
}

function subscribeToken(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function useInvitationToken() {
  useEffect(() => {
    readTokenFromLink();
    // A link pasted into an open tab only changes the hash, without a page load.
    window.addEventListener("hashchange", readTokenFromLink);
    return () => window.removeEventListener("hashchange", readTokenFromLink);
  }, []);
  return useSyncExternalStore(
    subscribeToken,
    () => tokenState,
    () => SERVER_STATE,
  );
}

function Notice(props: { title: string; message: string }) {
  return (
    <div className="flex flex-col gap-2 text-center">
      <h1 className="text-title-md">{props.title}</h1>
      <p className="text-body-sm text-muted">{props.message}</p>
    </div>
  );
}

export function InvitationSection() {
  const router = useRouter();
  const { token, ready } = useInvitationToken();
  const lookup = useInvitationLookup(token);
  const me = useMe({ skipAuthRedirect: true });
  const accept = useAcceptInvitation();
  const signOut = useSignOut();

  if (!ready || (token !== null && lookup.isPending) || me.isPending) {
    return <Skeleton className="h-48 w-full" aria-busy="true" />;
  }
  if (token === null) {
    return (
      <Notice title="Invitation not found" message="Open the link from your invitation email." />
    );
  }

  if (lookup.isError) {
    const error = lookup.error;
    if (isApiError(error) && error.code === "INVITATION_EXPIRED") {
      return (
        <Notice
          title="This invitation has expired"
          message="Ask the person who invited you to send a new one."
        />
      );
    }
    if (isApiError(error) && error.kind === "not-found") {
      return (
        <Notice
          title="Invitation not found"
          message="The link is not valid. Ask for a new invitation."
        />
      );
    }
    return <ErrorState message={error.message} onRetry={() => lookup.refetch()} />;
  }

  const invitation = lookup.data;
  if (!invitation) return <Skeleton className="h-48 w-full" aria-busy="true" />;
  const signedInEmail = me.data?.user.email;

  return (
    <div className="flex flex-col gap-4 text-center">
      <h1 className="text-title-md">Join {invitation.companyName}</h1>
      <p className="text-body-sm text-muted">
        {invitation.kind === "SUPPLIER"
          ? "You are invited as a supplier."
          : "You are invited as an employee."}{" "}
        This invitation is for {invitation.invitedEmail}.
      </p>

      {!signedInEmail && (
        <Button asChild>
          <Link href="/login?next=/invitation">Sign in to accept</Link>
        </Button>
      )}

      {signedInEmail && signedInEmail.toLowerCase() !== invitation.invitedEmail.toLowerCase() && (
        <>
          <p role="alert" className="text-body-sm text-error-strong">
            You are signed in as {signedInEmail}. Sign out and sign in with{" "}
            {invitation.invitedEmail} to accept.
          </p>
          <Button variant="secondary" disabled={signOut.isPending} onClick={() => signOut.mutate()}>
            Sign out
          </Button>
        </>
      )}

      {signedInEmail && signedInEmail.toLowerCase() === invitation.invitedEmail.toLowerCase() && (
        <>
          {accept.isError && (
            <p role="alert" className="text-body-sm text-error-strong">
              {accept.error.message}
            </p>
          )}
          <Button
            disabled={accept.isPending}
            onClick={() =>
              accept.mutate(token, {
                onSuccess: ({ accepted, me: fresh }) => {
                  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
                  router.replace(
                    accepted.kind === "SUPPLIER" ? "/portal/dashboard" : getHomeRoute(fresh),
                  );
                },
              })
            }
          >
            Accept invitation
          </Button>
        </>
      )}
    </div>
  );
}
