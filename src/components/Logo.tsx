import { cn } from "@/lib/cn";

type TLogoProps = {
  // "dark" is for a dark background: the name turns white.
  tone?: "light" | "dark";
};

// The mark follows docs/design Sidebar: a pink tile with a white "S" arrow and a square.
export function Logo(props: TLogoProps) {
  const { tone = "light" } = props;

  return (
    <span className={cn("flex items-center gap-2.5", tone === "dark" ? "text-canvas" : "text-ink")}>
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="10" className="fill-primary" />
        <g
          transform="translate(5 5)"
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-canvas"
        >
          <path d="M16.5 5H10a3.5 3.5 0 0 0 0 7h4a3.5 3.5 0 0 1 0 7H6" />
          <path d="M8.7 16.3L6 19l2.7 2.7" />
          <rect
            x="17.3"
            y="2.7"
            width="4.6"
            height="4.6"
            rx="1.2"
            className="fill-canvas stroke-none"
          />
        </g>
      </svg>
      <span className="text-display-sm">StockFlow</span>
    </span>
  );
}
