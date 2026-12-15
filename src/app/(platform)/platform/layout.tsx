import type { ReactNode } from "react";

type PlatformLayoutProps = {
  children: ReactNode;
};

export default function PlatformLayout(props: PlatformLayoutProps) {
  const { children } = props;
  return children;
}
