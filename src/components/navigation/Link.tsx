"use client";

import NextLink, { useLinkStatus } from "next/link";
import type { ComponentProps, ComponentType, FocusEvent } from "react";
import { createPortal } from "react-dom";
import { usePrefetchOnIntent } from "@/components/navigation/usePrefetchOnIntent";

type TNextLinkProps = ComponentProps<typeof NextLink>;

// Re-type locally so this is the only file that knows about the unstable prop.
const AppLink = NextLink as ComponentType<TNextLinkProps & { unstable_dynamicOnHover?: boolean }>;

type TLinkProps = Omit<TNextLinkProps, "href"> & {
  href: string;
  prefetchOnIntent?: boolean;
};

export function Link(props: TLinkProps) {
  const { href, prefetchOnIntent = true, onFocus, children, ...rest } = props;
  const intent = usePrefetchOnIntent(prefetchOnIntent ? href : null);

  const handleFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    onFocus?.(event);
    intent.onFocus();
  };

  return (
    <AppLink href={href} unstable_dynamicOnHover={prefetchOnIntent} onFocus={handleFocus} {...rest}>
      {children}
      <NavigationProgress />
    </AppLink>
  );
}

// Must sit inside the link, because useLinkStatus reads the nearest one. The portal puts the bar at
// the top of the page and keeps it out of the link's own layout. Only the last clicked link is pending.
function NavigationProgress() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return createPortal(<div aria-hidden="true" className="navigation-progress" />, document.body);
}
