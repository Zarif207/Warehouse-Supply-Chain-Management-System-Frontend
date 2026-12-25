import type { ReactNode } from "react";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";

type TAnswerPanelProps = {
  title: string;
  // The square with the tick or the cross.
  mark: ReactNode;
  lead: string;
  // The answer being written has the coloured edge.
  className?: string;
  children: ReactNode;
  // The button, at the bottom of both panels at the same height.
  action: ReactNode;
};

export function AnswerPanel(props: TAnswerPanelProps) {
  const { title, mark, lead, className, children, action } = props;

  return (
    <Panel className={cn("flex flex-col gap-4 px-5 py-6 sm:px-8", className)}>
      <div className="flex items-center gap-3">
        {mark}
        <h2 className="text-display-lg">{title}</h2>
      </div>
      <p className="text-title-sm font-semibold">{lead}</p>
      <div className="flex flex-col gap-3">{children}</div>
      <div className="mt-auto flex flex-col gap-3 pt-4 *:w-full">{action}</div>
    </Panel>
  );
}
