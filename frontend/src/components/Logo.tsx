export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="1" y="1" width="26" height="26" rx="3" fill="#14243b" />
        <rect x="6" y="15" width="7" height="7" fill="#f4c21b" />
        <rect x="15" y="15" width="7" height="7" fill="#fff" />
        <rect x="6" y="6" width="7" height="7" fill="#fff" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight [font-stretch:115%]">StockFlow</span>
    </span>
  );
}
