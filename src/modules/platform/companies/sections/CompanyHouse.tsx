import { cn } from "@/lib/cn";

type TCompanyHouseProps = {
  warehouses: number;
  // How many the plan allows; one door each, five at most.
  limit?: number;
  suspended?: boolean;
  // On a pink ground the roof turns ink and the walls white.
  onBrand?: boolean;
  className?: string;
};

// A company is drawn as its working premises. The doors represent used warehouses (up to five
// visible; the actual count is always printed next to the drawing).
export function CompanyHouse(props: TCompanyHouseProps) {
  const { warehouses, limit = 5, suspended = false, onBrand = false, className } = props;
  const slots = Math.min(5, Math.max(1, limit));
  const doors = Math.min(slots, Math.max(0, warehouses));
  // Fewer doors than five stay in the middle of the wall.
  const first = 42 + (5 - slots) * 16;
  const roof = onBrand ? "fill-ink" : "fill-primary";
  const wall = onBrand ? "fill-canvas" : "fill-primary-soft";
  return (
    <svg viewBox="0 0 240 116" className={cn("h-28 w-full", className)} aria-hidden="true">
      <rect x="8" y="106" width="224" height="4" rx="2" className="fill-hairline-soft" />
      <path d="M32 45 120 9l88 36v61H32z" className={suspended ? "fill-surface-strong" : wall} />
      <path d="M23 43 120 3l97 40-6 13-91-38-91 38z" className={suspended ? "fill-muted" : roof} />
      <rect x="105" y="34" width="30" height="18" rx="3" className="fill-canvas" />
      {Array.from({ length: slots }, (_, index) => (
        <g key={index}>
          <rect
            x={first + index * 32}
            y="62"
            width="27"
            height="44"
            rx="3"
            className={index < doors && !suspended ? "fill-primary" : "fill-hairline"}
          />
          <path
            d={`M${first + 3 + index * 32} 76 h21 M${first + 3 + index * 32} 86 h21 M${first + 3 + index * 32} 96 h21`}
            className="stroke-canvas"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}
