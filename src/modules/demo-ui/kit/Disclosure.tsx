import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

// Details most people do not need. The native element brings the keyboard and find-in-page.
export function Disclosure(props: { label: string; children: ReactNode }) {
  return (
    <details className="group">
      <summary className="flex min-h-10 w-fit list-none items-center gap-1.5 rounded-xs text-title-sm underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
        {props.label}
        <ChevronDown
          className="size-5 text-muted transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <div className="pt-2">{props.children}</div>
    </details>
  );
}
