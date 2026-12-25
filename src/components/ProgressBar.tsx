import { cn } from "@/lib/cn";

type TProgressBarProps = {
  value: number;
  max: number;
  label: string;
  className?: string;
  // "primary" for a plan or trial, "ink" for goods received or picked.
  tone?: "ink" | "primary" | "success";
};

const tones = { ink: "fill-ink", primary: "fill-primary", success: "fill-success" };

// An SVG rect, so the width needs no inline style and no arbitrary class.
export function ProgressBar(props: TProgressBarProps) {
  const { value, max, label, className, tone = "ink" } = props;
  const share = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  return (
    <svg
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-hairline-soft", className)}
    >
      <rect width={`${share}%`} height="100%" className={tones[tone]} />
    </svg>
  );
}
