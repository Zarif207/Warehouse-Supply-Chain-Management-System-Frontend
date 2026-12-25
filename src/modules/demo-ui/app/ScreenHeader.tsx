import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { IconTile, type TTileTone } from "../kit/IconTile";

type TScreenHeaderProps = {
  icon: LucideIcon;
  tone: TTileTone;
  title: string;
  trail?: string;
  below: ReactNode;
  actions?: ReactNode;
};

// The white card on top of a screen: icon, title, what matters about it now, and the actions.
export function ScreenHeader(props: TScreenHeaderProps) {
  const { icon, tone, title, trail, below, actions } = props;
  return (
    <header className="flex flex-col gap-5 rounded-lg bg-canvas p-5 sm:px-8 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        <IconTile icon={icon} tone={tone} className="size-14" />
        <div className="flex min-w-0 flex-col gap-1.5">
          <ShowIf condition={trail !== undefined}>
            <p className="text-body-sm text-muted">{trail} /</p>
          </ShowIf>
          <h2 className="text-display-xl">{title}</h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-body-md text-muted">
            {below}
          </div>
        </div>
      </div>
      <ShowIf condition={actions !== undefined}>
        <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
      </ShowIf>
    </header>
  );
}
