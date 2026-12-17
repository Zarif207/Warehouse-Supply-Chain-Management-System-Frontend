"use client";

import NextLink from "next/link";
import type { ComponentProps, ComponentType, FocusEvent } from "react";
import { usePrefetchOnIntent } from "@/components/navigation/usePrefetchOnIntent";

type NextLinkProps = ComponentProps<typeof NextLink>;

// Re-type locally so this is the only file that knows about the unstable prop.
const AppLink = NextLink as ComponentType<NextLinkProps & { unstable_dynamicOnHover?: boolean }>;

type LinkProps = Omit<NextLinkProps, "href"> & {
  href: string;
  prefetchOnIntent?: boolean;
};

export function Link(props: LinkProps) {
  const { href, prefetchOnIntent = true, onFocus, ...rest } = props;
  const intent = usePrefetchOnIntent(prefetchOnIntent ? href : null);

  const handleFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    onFocus?.(event);
    intent.onFocus();
  };

  return (
    <AppLink
      href={href}
      unstable_dynamicOnHover={prefetchOnIntent}
      onFocus={handleFocus}
      {...rest}
    />
  );
}
