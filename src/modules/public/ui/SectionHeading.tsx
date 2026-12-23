import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TSectionHeadingProps = {
  eyebrow: string;
  // Text, with a Highlight or Underline around the words the design marks.
  title: ReactNode;
  isCentered?: boolean;
  // For sections with a red background
  onPrimary?: boolean;
};

export function SectionHeading(props: TSectionHeadingProps) {
  const { eyebrow, title, isCentered = false, onPrimary = false } = props;

  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-4",
        isCentered ? "mx-auto items-center text-center" : "items-start",
      )}
    >
      <p
        className={cn(
          "flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold",
          onPrimary ? "bg-primary-active text-on-primary" : "bg-surface-strong text-primary-active",
        )}
      >
        <span className="size-1.5 bg-current" />
        {eyebrow}
      </p>
      <h2 className={cn("text-headline text-balance", onPrimary && "text-on-primary")}>{title}</h2>
    </div>
  );
}

type TMarkProps = {
  children: ReactNode;
};

/** Soft red marker stroke behind the lower half of the words */
export function Highlight(props: TMarkProps) {
  const { children } = props;
  return (
    <span className="bg-linear-to-t from-primary-soft from-45% to-transparent to-45% box-decoration-clone px-1 whitespace-nowrap">
      {children}
    </span>
  );
}

/** Thick line under the words: red, or light on a red background */
export function Underline(props: TMarkProps & { onPrimary?: boolean }) {
  const { children, onPrimary = false } = props;
  return (
    <span
      className={cn(
        "underline decoration-4 underline-offset-8",
        onPrimary ? "decoration-primary-soft" : "decoration-primary",
      )}
    >
      {children}
    </span>
  );
}
