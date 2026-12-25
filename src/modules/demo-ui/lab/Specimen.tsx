import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TSpecimenProps = {
  // The rule ids in docs/ui-design-feedback.md, for whoever edits this file.
  ids: string[];
  title: string;
  // The rule in one or two sentences.
  rule: ReactNode;
  // Shows the example straight on the grey page, for examples that bring their own panels.
  isOnPage?: boolean;
  children: ReactNode;
};

export function Specimen(props: TSpecimenProps) {
  const { title, rule, isOnPage = false, children } = props;
  return (
    <section
      aria-label={title}
      className={cn(
        "flex min-w-0 scroll-mt-6 flex-col gap-6",
        isOnPage ? "pt-4" : "rounded-md bg-canvas p-5 sm:p-8",
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="text-display-lg">{title}</h2>
        </div>
        <p className="max-w-3xl text-body-md text-pretty text-muted">{rule}</p>
      </div>
      {children}
    </section>
  );
}

// A named part of a specimen.
export function Example(props: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="text-title-md">{props.title}</h3>
      <div className={props.className}>{props.children}</div>
    </div>
  );
}
