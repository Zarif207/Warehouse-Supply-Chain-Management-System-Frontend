import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type THeadingProps = {
  id: string;
  eyebrow: string;
  children: ReactNode;
  // Text under the heading.
  lead?: string;
  align?: "left" | "center";
};

export function Heading(props: THeadingProps) {
  const { id, eyebrow, children, lead, align = "left" } = props;

  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="text-section">
        {children}
      </h2>
      {lead && <p className="text-lead text-muted">{lead}</p>}
    </div>
  );
}
