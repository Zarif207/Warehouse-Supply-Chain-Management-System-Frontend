// A van with one row of boxes per chosen order, from the locked drawing.
export function VanDrawing(props: { boxes: number }) {
  const { boxes } = props;
  const shown = Math.min(8, boxes);

  return (
    <svg viewBox="0 0 400 180" aria-hidden="true" className="w-full max-w-sm">
      <rect
        x="10"
        y="20"
        width="270"
        height="125"
        rx="14"
        strokeWidth="6"
        className="fill-canvas stroke-ink"
      />
      <path
        d="M280 62h62l48 50v33H280z"
        strokeWidth="6"
        strokeLinejoin="round"
        className="fill-primary stroke-ink"
      />
      <path
        d="M300 78h38l28 32h-66z"
        strokeWidth="4"
        strokeLinejoin="round"
        className="fill-pack-sky-soft stroke-ink"
      />
      {Array.from({ length: shown }, (_, index) => (
        <rect
          key={index}
          x={28 + (index % 4) * 61}
          y={index < 4 ? 94 : 48}
          width="54"
          height="42"
          rx="4"
          strokeWidth="2"
          className="fill-pack-amber-soft stroke-pack-brown"
        />
      ))}
      {[80, 335].map((x) => (
        <g key={x}>
          <circle cx={x} cy="148" r="28" className="fill-ink" />
          <circle cx={x} cy="148" r="11" className="fill-canvas" />
        </g>
      ))}
    </svg>
  );
}
