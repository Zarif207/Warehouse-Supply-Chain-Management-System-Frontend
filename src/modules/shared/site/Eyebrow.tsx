import { cn } from "@/lib/cn";

type TEyebrowProps = {
  children: string;
  // "onRed" is for a red background.
  tone?: "default" | "onRed";
};

export function Eyebrow(props: TEyebrowProps) {
  const { children, tone = "default" } = props;

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-caption font-semibold",
        tone === "onRed" ? "bg-canvas/15 text-canvas" : "bg-surface-soft text-site-strong",
      )}
    >
      <span className="size-1.5 rounded-xs bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}
