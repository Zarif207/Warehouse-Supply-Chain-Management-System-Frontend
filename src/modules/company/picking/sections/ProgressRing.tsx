import { cn } from "@/lib/cn";

const RADIUS = 42;
const LENGTH = 2 * Math.PI * RADIUS;

type TProgressRingProps = {
  percent: number;
  label: string;
  // The number inside; leave out to draw the ring alone.
  text?: string;
  className?: string;
  textClassName?: string;
};

export function ProgressRing(props: TProgressRingProps) {
  const { percent, label, text, className, textClassName } = props;
  const share = Math.min(100, Math.max(0, percent));

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={label}
      className={cn("size-16 shrink-0", className)}
    >
      <circle
        cx="50"
        cy="50"
        r={RADIUS}
        fill="none"
        strokeWidth="9"
        className="stroke-hairline-soft"
      />
      {share > 0 ? (
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={LENGTH}
          strokeDashoffset={LENGTH * (1 - share / 100)}
          transform="rotate(-90 50 50)"
          className="stroke-primary"
        />
      ) : null}
      {text ? (
        <text
          x="50"
          y="50"
          textAnchor="middle"
          dominantBaseline="central"
          className={cn("fill-ink text-title-md font-semibold tabular-nums", textClassName)}
        >
          {text}
        </text>
      ) : null}
    </svg>
  );
}
