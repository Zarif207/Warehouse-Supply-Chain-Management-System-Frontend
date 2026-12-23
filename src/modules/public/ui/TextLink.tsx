import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";

type TTextLinkProps = {
  href: string;
  // Read out after the label, so repeated labels like "Learn more" stay distinct.
  context?: string;
  className?: string;
  children: ReactNode;
};

export function TextLink(props: TTextLinkProps) {
  const { href, context, className, children } = props;

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1 self-start font-semibold text-primary-active hover:underline",
        className,
      )}
    >
      {children}
      {context && <span className="sr-only">{context}</span>}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
