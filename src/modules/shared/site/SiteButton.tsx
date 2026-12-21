import type { ComponentProps } from "react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";

type TSiteButtonProps = ComponentProps<typeof Link> & {
  tone?: "red" | "white";
};

const tones = {
  red: "border-site bg-site text-canvas",
  white: "border-border-strong bg-canvas text-ink",
};

export function SiteButton(props: TSiteButtonProps) {
  const { tone = "red", className, ...rest } = props;

  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-sm border px-5 text-body-sm font-semibold transition hover:-translate-y-1 hover:shadow-float",
        tones[tone],
        className,
      )}
      {...rest}
    />
  );
}
