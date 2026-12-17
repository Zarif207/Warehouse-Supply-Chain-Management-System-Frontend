import type { ReactNode } from "react";
import { PlatformShell } from "@/modules/platform/platform-shell/PlatformShell";

type PlatformLayoutProps = {
  children: ReactNode;
};

export default function PlatformLayout(props: PlatformLayoutProps) {
  const { children } = props;
  return <PlatformShell>{children}</PlatformShell>;
}
