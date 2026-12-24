"use client";

import type { ReactNode } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { ErrorState } from "@/components/ErrorState";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { getHomeRoute } from "@/modules/shared/session/home-route";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import type { TMe } from "@/types/session/me.types";

type TSessionGuardProps = {
  area: "platform" | "portal";
  children: ReactNode;
};

// True when this signed-in user may use the area. The backend still authorizes every request.
const areaRules: Record<
  TSessionGuardProps["area"],
  { allow: (me: TMe) => boolean; denied: string }
> = {
  platform: {
    allow: (me) => me.user.isPlatformAdmin,
    denied: "Only platform admins can open this area.",
  },
  portal: {
    allow: (me) => me.supplierCompanies.length > 0,
    denied: "This area is for suppliers linked to a company.",
  },
};

// Guards the platform and portal route groups. No session is handled globally: a 401 sends the
// user to /login (QueryProvider), so this only shows a loading state meanwhile.
export function SessionGuard(props: TSessionGuardProps) {
  const { area, children } = props;
  const { allow, denied } = areaRules[area];
  const me = useMe();

  if (me.isPending || (me.isError && isApiError(me.error) && me.error.kind === "unauthenticated")) {
    return <Skeleton className="m-8 h-64" aria-busy="true" />;
  }
  if (me.isError) {
    return <ErrorState message="We could not load your session." onRetry={() => me.refetch()} />;
  }
  if (!allow(me.data)) {
    const home = getHomeRoute(me.data);
    return (
      <AccessDenied
        message={denied}
        backHref={home}
        backLabel={home === "/login" ? "Go to sign in" : "Go to your home"}
      />
    );
  }
  return <>{children}</>;
}
