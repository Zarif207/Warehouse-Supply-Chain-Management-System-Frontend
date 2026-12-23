import { cn } from "@/lib/cn";

type TLineIconProps = {
  // Path data on a 24 x 24 grid, drawn in the current text color.
  path: string;
  className?: string;
};

export const CHECK_PATH = "M5 12l5 5 9-10";
export const CHEVRON_DOWN_PATH = "M6 9l6 6 6-6";

export function LineIcon(props: TLineIconProps) {
  const { path, className } = props;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-5 shrink-0", className)}
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
