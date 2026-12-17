import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-1 text-badge whitespace-nowrap",
  {
    variants: {
      variant: {
        neutral: "bg-surface-strong text-ink",
        primary: "bg-primary text-on-primary",
        outline: "border border-hairline bg-canvas text-ink",
        error: "bg-error-soft text-error-strong",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

type TBadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge(props: TBadgeProps) {
  const { className, variant, ...rest } = props;
  return <span className={cn(badgeVariants({ variant }), className)} {...rest} />;
}
