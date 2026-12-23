import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";

type TButtonLinkVariant = "primary" | "outline" | "soft" | "dark" | "ghostOnDark";

type TButtonLinkProps = {
  href: string;
  variant?: TButtonLinkVariant;
  className?: string;
  children: ReactNode;
};

const VARIANT_CLASSES: Record<TButtonLinkVariant, string> = {
  primary:
    "border-primary bg-primary text-on-primary hover:border-primary-active hover:bg-primary-active",
  outline: "border-border-strong bg-canvas text-ink hover:bg-surface-strong",
  soft: "border-primary bg-surface-soft text-primary-active hover:bg-primary-soft",
  dark: "border-ink bg-ink text-canvas hover:border-body hover:bg-body",
  ghostOnDark: "border-muted-soft text-canvas hover:bg-body",
};

// A link that looks like a button, for the calls to action on public pages.
export function ButtonLink(props: TButtonLinkProps) {
  const { href, variant = "primary", className, children } = props;

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-sm border px-6 text-center font-semibold transition-colors motion-reduce:transition-none",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
