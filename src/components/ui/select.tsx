import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { fieldStyles } from "@/components/ui/input";

export function Select(props: ComponentProps<"select">) {
  const { className, children, ...rest } = props;
  return (
    <div className="relative">
      <select className={cn(fieldStyles, "h-14 appearance-none pr-10", className)} {...rest}>
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
    </div>
  );
}
