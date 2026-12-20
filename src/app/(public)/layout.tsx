import type { ReactNode } from "react";
import { QueryProvider } from "@/modules/shared/query-provider/QueryProvider";

type PublicLayoutProps = {
  children: ReactNode;
};

export default function PublicLayout(props: PublicLayoutProps) {
  const { children } = props;
  return <QueryProvider>{children}</QueryProvider>;
}
