import { cn } from "@/lib/cn";

type TLogoProps = {
  // "dark" is for a dark background: the name turns white.
  tone?: "light" | "dark";
};

export function Logo(props: TLogoProps) {
  const { tone = "light" } = props;

  return (
    <span className={cn("flex items-center gap-2.5", tone === "dark" ? "text-canvas" : "text-ink")}>
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="1" y="1" width="26" height="26" rx="6" className="fill-primary" />
        <rect x="6" y="15" width="7" height="7" rx="1" className="fill-canvas" />
        <rect x="15" y="15" width="7" height="7" rx="1" className="fill-canvas" />
        <rect x="6" y="6" width="7" height="7" rx="1" className="fill-canvas" />
      </svg>
      <span className="text-display-sm">StockFlow</span>
    </span>
  );
}
