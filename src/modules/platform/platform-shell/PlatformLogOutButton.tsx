"use client";

import { LogOut } from "lucide-react";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";

export function PlatformLogOutButton(props: { className?: string }) {
  const { className } = props;
  const signOut = useSignOut();

  return (
    <BaseButton
      variant="secondary"
      size="sm"
      className={className}
      isLoading={signOut.isPending}
      onClick={() => signOut.mutate()}
    >
      <LogOut aria-hidden="true" />
      Log out
    </BaseButton>
  );
}
