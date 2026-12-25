import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium transition duration-100 enabled:active:scale-98 motion-reduce:transition-none motion-reduce:enabled:active:scale-100 disabled:cursor-not-allowed [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "rounded-full bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active disabled:bg-primary-disabled disabled:text-on-primary-disabled",
        secondary:
          "rounded-full border border-border-strong bg-canvas text-ink hover:border-ink hover:bg-surface-soft disabled:border-hairline disabled:text-muted-soft disabled:hover:bg-canvas",
        soft: "rounded-full bg-surface-strong text-ink hover:bg-hairline-soft active:bg-hairline disabled:bg-surface-soft disabled:text-muted-soft",
        ghost:
          "rounded-full text-ink hover:bg-surface-strong active:bg-hairline-soft disabled:text-muted-soft disabled:hover:bg-transparent",
        // Only for an action that cannot be undone. Brand pink always means "go on".
        danger:
          "rounded-full bg-danger text-on-danger hover:bg-danger-hover disabled:bg-surface-strong disabled:text-muted-soft",
        tertiary:
          "rounded-full text-ink hover:underline disabled:text-muted-soft disabled:no-underline",
        pill: "rounded-full bg-primary text-on-primary active:bg-primary-active disabled:bg-primary-disabled",
        icon: "rounded-full bg-surface-strong text-ink hover:bg-hairline-soft disabled:text-muted-soft",
      },
      size: {
        lg: "h-14 px-7 text-title-md",
        md: "h-12 px-6 text-title-sm",
        sm: "h-10 px-4 text-caption",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type TButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button(props: TButtonProps) {
  const { className, variant, size, asChild = false, type = "button", ...rest } = props;
  const Component = asChild ? Slot : "button";
  const buttonType = asChild ? undefined : type;

  return (
    <Component
      type={buttonType}
      className={cn(buttonVariants({ variant, size }), className)}
      {...rest}
    />
  );
}

export { buttonVariants };
