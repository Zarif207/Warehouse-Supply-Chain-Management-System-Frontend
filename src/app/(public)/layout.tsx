import type { ReactNode } from "react";

type PublicLayoutProps = {
  children: ReactNode;
};

export default function PublicLayout(props: PublicLayoutProps) {
  const { children } = props;
  return children;
}
