import { cn } from "@/lib/cn";

type TLogoProps = {
  // Sets the text color, for example on a dark background.
  className?: string;
};

// The only brand mark: use it in the site header, the footer and the workspace sidebar.
export function Logo(props: TLogoProps) {
  const { className } = props;

  return (
    <span className={cn("flex items-center gap-2.5 text-ink", className)}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-on-primary"
          aria-hidden="true"
        >
          <path d="M16.5 5H10a3.5 3.5 0 0 0 0 7h4a3.5 3.5 0 0 1 0 7H6" />
          <path d="M8.7 16.3L6 19l2.7 2.7" />
          <rect
            x="17.3"
            y="2.7"
            width="4.6"
            height="4.6"
            rx="1.2"
            className="fill-on-primary stroke-none"
          />
        </svg>
      </span>
      <span className="text-xl font-bold tracking-tight">
        stock<span className="text-primary">flow</span>
      </span>
    </span>
  );
}
