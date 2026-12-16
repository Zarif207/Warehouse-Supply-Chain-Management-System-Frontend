export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="1" y="1" width="26" height="26" rx="3" className="fill-ink" />
        <rect x="6" y="15" width="7" height="7" className="fill-primary" />
        <rect x="15" y="15" width="7" height="7" className="fill-canvas" />
        <rect x="6" y="6" width="7" height="7" className="fill-canvas" />
      </svg>
      <span className="text-lg font-bold tracking-tight">StockFlow</span>
    </span>
  );
}
