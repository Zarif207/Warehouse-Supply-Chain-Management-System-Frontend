import { Inbox, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { BaseImage } from "@/components/reusable-components/images/BaseImage";
import { cn } from "@/lib/cn";

type TEmptyStateProps = {
  icon?: LucideIcon;
  // A drawing from public/website, for example "/website/approvals.svg". Replaces the icon.
  art?: string;
  title: string;
  description?: string;
  // Usually one button, such as "Clear filters" or "Add product".
  action?: ReactNode;
  className?: string;
};

// For a list that has no rows. A failed load is not empty: use ErrorState for that.
export function EmptyState(props: TEmptyStateProps) {
  const { icon: Icon = Inbox, art, title, description, action, className } = props;

  return (
    <StateFrame
      className={className}
      mark={
        art ? (
          <BaseImage
            src={art}
            alt=""
            sizes="180px"
            unoptimized
            className="h-32 w-44 bg-transparent"
            imageClassName="object-contain"
          />
        ) : (
          <StateIcon icon={Icon} />
        )
      }
      title={title}
      description={description}
      action={action}
    />
  );
}

type TStateFrameProps = {
  mark: ReactNode;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  role?: "alert" | "status";
};

// The one shape of the empty, error, not allowed and not found states (UI-21).
export function StateFrame(props: TStateFrameProps) {
  const { mark, title, description, action, className, role } = props;

  return (
    <div
      role={role}
      className={cn(
        "flex min-h-80 flex-col items-center justify-center gap-4 rounded-md bg-canvas px-4 py-10 text-center",
        className,
      )}
    >
      {mark}
      <div className="flex max-w-sm flex-col items-center gap-1">
        <p className="text-display-sm text-balance">{title}</p>
        {description ? (
          <div className="text-body-sm text-pretty text-muted">{description}</div>
        ) : null}
      </div>
      {action ? <div className="flex w-full flex-col items-center gap-3">{action}</div> : null}
    </div>
  );
}

export function StateIcon(props: { icon: LucideIcon }) {
  const { icon: Icon } = props;
  return (
    <span className="flex size-14 items-center justify-center rounded-md bg-primary-soft text-primary-text">
      <Icon className="size-6" aria-hidden="true" />
    </span>
  );
}
