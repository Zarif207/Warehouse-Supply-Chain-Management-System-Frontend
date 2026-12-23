import type { ReactNode } from "react";
import { PublicShell } from "@/modules/public/layout/PublicShell";

type PublicLayoutProps = {
  children: ReactNode;
};

export default function PublicLayout(props: PublicLayoutProps) {
  const { children } = props;
  return <PublicShell>{children}</PublicShell>;
}
