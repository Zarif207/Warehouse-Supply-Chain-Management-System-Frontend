import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const DropdownMenu = DropdownPrimitive.Root;
export const DropdownMenuTrigger = DropdownPrimitive.Trigger;

export function DropdownMenuContent(props: ComponentProps<typeof DropdownPrimitive.Content>) {
  const { className, sideOffset = 8, ...rest } = props;
  return (
    <DropdownPrimitive.Portal>
      <DropdownPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          "menu-in z-50 min-w-56 rounded-md border border-hairline bg-canvas p-2 text-ink shadow-float",
          className,
        )}
        {...rest}
      />
    </DropdownPrimitive.Portal>
  );
}

export function DropdownMenuItem(props: ComponentProps<typeof DropdownPrimitive.Item>) {
  const { className, ...rest } = props;
  return (
    <DropdownPrimitive.Item
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-body-sm outline-none data-disabled:cursor-not-allowed data-disabled:text-muted-soft data-highlighted:bg-surface-soft",
        className,
      )}
      {...rest}
    />
  );
}

export function DropdownMenuLabel(props: ComponentProps<typeof DropdownPrimitive.Label>) {
  const { className, ...rest } = props;
  return (
    <DropdownPrimitive.Label
      className={cn("px-3 py-2 text-caption text-muted", className)}
      {...rest}
    />
  );
}

export function DropdownMenuSeparator(props: ComponentProps<typeof DropdownPrimitive.Separator>) {
  const { className, ...rest } = props;
  return (
    <DropdownPrimitive.Separator
      className={cn("my-2 h-px bg-hairline-soft", className)}
      {...rest}
    />
  );
}
