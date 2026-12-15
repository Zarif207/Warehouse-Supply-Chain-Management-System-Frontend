export function Logo() {
  return (
    <span className="inline-flex items-center gap-space-sm">
      <svg
        viewBox="0 0 36 36"
        className="size-9 shrink-0 text-primary"
        fill="none"
        aria-hidden="true"
      >
        <rect x="1" y="1" width="34" height="34" rx="10" fill="currentColor" />

        <g
          className="text-on-primary"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 15.5L18 8L28 15.5V28H8V15.5Z" />
          <path d="M12.5 18.5H23.5" />
          <path d="M12.5 22.5H23.5" />
          <path d="M16 28V23H20V28" />
        </g>
      </svg>

      <span className="text-display-sm font-semibold tracking-tight text-ink">
        StockFlow
      </span>
    </span>
  );
}
