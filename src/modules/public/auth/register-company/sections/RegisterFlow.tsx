"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { getHomeRoute } from "@/modules/shared/session/home-route";
import { useMe } from "@/modules/shared/session/services/session.service.hooks";
import { StoryFrame } from "../../components/AuthFrames";
import { CreateCompanySection, TrialStory } from "./CreateCompanySection";
import { SignUpFrame } from "./SignUpFrame";
import { SignUpSection } from "./SignUpSection";

export function RegisterFlow() {
  const router = useRouter();
  // `new=1` comes from "Start your own company" and from a login without any company.
  const isNewCompany = useSearchParams().has("new");
  const me = useMe({ skipAuthRedirect: true });

  const hasHome =
    !!me.data && (me.data.memberships.length > 0 || me.data.supplierCompanies.length > 0);
  const home = me.data ? getHomeRoute(me.data) : null;
  const shouldLeave = hasHome && !isNewCompany;

  useEffect(() => {
    if (shouldLeave && home) router.replace(home);
  }, [shouldLeave, home, router]);

  if (shouldLeave || (isNewCompany && me.isPending)) return <SignUpFrame />;

  if (me.data) {
    return (
      <StoryFrame story={<TrialStory />} phoneLine="30 days free">
        <CreateCompanySection backHref={hasHome ? home : null} />
      </StoryFrame>
    );
  }

  return (
    <SignUpFrame>
      <SignUpSection />
    </SignUpFrame>
  );
}
