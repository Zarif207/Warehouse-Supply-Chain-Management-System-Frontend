import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";

// The underlined link of the signed-out pages.
export function TextLink(props: { href: string; children: ReactNode }) {
  return (
    <Link
      href={props.href}
      className="rounded-xs font-semibold underline underline-offset-4 hover:text-primary-text"
    >
      {props.children}
    </Link>
  );
}
