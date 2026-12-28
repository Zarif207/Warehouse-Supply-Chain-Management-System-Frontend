import { cn } from "@/lib/cn";

export type TTab = { value: string; label: string; count?: number };

type TUnderlineTabsProps = {
  tabs: TTab[];
  value: string;
  onChange: (value: string) => void;
  label: string;
};

// The tabs of a list page, each with its count. They scroll sideways on a phone.
export function UnderlineTabs(props: TUnderlineTabsProps) {
  const { tabs, value, onChange, label } = props;

  return (
    <div role="group" aria-label={label} className="scrollbar-none flex gap-2 overflow-x-auto py-2">
      {tabs.map((tab) => {
        const isOn = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={isOn}
            onClick={() => onChange(tab.value)}
            className={cn(
              "flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3 text-body-sm whitespace-nowrap transition-colors",
              isOn
                ? "bg-primary-soft font-semibold text-primary-text"
                : "text-muted hover:bg-surface-soft hover:text-ink",
            )}
          >
            {tab.label}
            {tab.count === undefined ? null : (
              <span className="rounded-full bg-surface-strong px-2 text-micro font-semibold text-ink tabular-nums">
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
