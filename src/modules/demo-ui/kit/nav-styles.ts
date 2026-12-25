import { cn } from "@/lib/cn";

// Where you are: a soft pink bar and heavier text.
export function navItemStyles(isActive: boolean) {
  return cn(
    "flex min-h-10 w-full items-center gap-3 rounded-sm px-3 text-left text-body-sm whitespace-nowrap [&_svg]:size-5 [&_svg]:shrink-0",
    isActive
      ? "bg-primary-soft font-semibold text-primary-text"
      : "font-medium text-muted hover:bg-surface-soft hover:text-ink",
  );
}
