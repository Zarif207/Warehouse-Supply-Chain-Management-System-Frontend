import { cn } from "@/lib/cn";

type TMascotProps = {
  says: string;
  className?: string;
};

// The walking carton from the design.
export function Mascot(props: TMascotProps) {
  const { says, className } = props;

  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none flex flex-col items-end gap-1", className)}
    >
      <span className="rounded-md rounded-br-xs bg-ink px-3 py-2 text-caption-sm font-bold whitespace-nowrap text-canvas shadow-float">
        {says}
      </span>
      <svg width="96" height="112" viewBox="0 0 120 140" className="animate-float overflow-visible">
        <ellipse cx="60" cy="132" rx="34" ry="6" className="fill-ink opacity-20" />
        <path
          d="M45 108v20M75 108v20"
          strokeWidth="10"
          strokeLinecap="round"
          className="stroke-ink"
        />
        <path
          d="M34 128h18M68 128h18"
          strokeWidth="8"
          strokeLinecap="round"
          className="stroke-site"
        />
        <path d="M22 44 60 30l38 14-38 14z" fill="#edc08a" />
        <path d="m22 44 38 14v54L22 98z" fill="#d9a066" />
        <path d="M98 44 60 58v54l38-14z" fill="#c28a52" />
        <ellipse cx="34" cy="72" rx="4.2" ry="5.6" className="fill-ink" />
        <ellipse cx="50" cy="78" rx="4.2" ry="5.6" className="fill-ink" />
        <path
          d="M36 86q6 6 13 3"
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          className="stroke-ink"
        />
        <path
          d="M96 74q14-10 16-26"
          fill="none"
          stroke="#c28a52"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
