"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { getHomeRoute, safeNextPath } from "@/modules/shared/session/home-route";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import { pendingInvitationPath } from "../../invitation/pending-invitation";
import { LoginSection } from "./LoginSection";
import { LoginSkeleton } from "./LoginSkeleton";

// Waits for the session check, so a signed-in person never sees the form.
export function LoginGate() {
  const router = useRouter();
  const search = useSearchParams();
  const me = useMe({ skipAuthRedirect: true });
  const next = safeNextPath(search.get("next"));
  const home = me.data
    ? (next ?? pendingInvitationPath(me.data.user.email) ?? getHomeRoute(me.data))
    : null;

  useEffect(() => {
    if (home) router.replace(home);
  }, [home, router]);

  if (me.isPending || home) return <LoginSkeleton />;

  const notice = search.has("reset") ? "Password changed. Log in with the new one." : null;
  return <LoginSection notice={notice} />;
}
