import { PackArt, type TPackKind } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";

type TShopFrontProps = {
  name: string;
  // The smaller line on the sign, such as the address.
  sub?: string;
  className?: string;
};

// The packs in the window, two rows of three, from the locked drawing.
const goods: { kind: TPackKind; art: string; ground: string }[] = [
  { kind: "box", art: "text-pack-amber", ground: "fill-pack-amber-soft" },
  { kind: "box", art: "text-pack-orange", ground: "fill-pack-orange-soft" },
  { kind: "bar", art: "text-pack-rose", ground: "fill-pack-rose-soft" },
  { kind: "pouch", art: "text-pack-brown", ground: "fill-pack-brown-soft" },
  { kind: "bottle", art: "text-pack-sky", ground: "fill-pack-sky-soft" },
  { kind: "box", art: "text-pack-rose", ground: "fill-pack-rose-soft" },
];

const stripes = 9;
const stripe = 460 / stripes;

function cut(text: string, length: number) {
  return text.length > length ? `${text.slice(0, length - 1).trimEnd()}…` : text;
}

// A small shop with its name on the sign (9.2, 9.3).
export function ShopFront(props: TShopFrontProps) {
  const { name, sub, className } = props;
  const isLong = name.length > 20;

  return (
    <svg
      viewBox="0 0 460 368"
      role="img"
      aria-label={sub ? `Shop front of ${name}, ${sub}` : `Shop front of ${name}`}
      className={cn("h-auto w-full", className)}
    >
      <g className="stroke-ink" strokeWidth="3">
        <rect x="22" y="70" width="416" height="284" rx="6" className="fill-canvas" />
        <rect x="46" y="176" width="236" height="118" rx="6" className="fill-info-soft" />
        <path d="M46 235h236" />
        <rect x="314" y="164" width="92" height="190" rx="6" className="fill-picture" />
        <rect x="328" y="180" width="64" height="84" rx="4" className="fill-canvas" />
      </g>
      <circle cx="392" cy="286" r="5" className="fill-ink" />
      <rect x="8" y="350" width="444" height="12" rx="6" className="fill-ink" />
      {Array.from({ length: stripes }, (_, index) => (
        <path
          key={index}
          d={`M${index * stripe} 96h${stripe}v30a${stripe / 2} ${stripe / 2} 0 0 1-${stripe} 0z`}
          className={cn("stroke-ink", index % 2 === 0 ? "fill-primary" : "fill-canvas")}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ))}
      <rect x="30" y="8" width="400" height="80" rx="12" className="fill-ink" />
      <g className="fill-canvas" textAnchor="middle">
        <text x="230" y={sub ? 48 : 58} fontSize={isLong ? 22 : 30} fontWeight="700">
          {cut(name, 30)}
        </text>
        {sub ? (
          <text x="230" y="72" fontSize="14" opacity=".8">
            {cut(sub, 48)}
          </text>
        ) : null}
      </g>
      {goods.map((pack, index) => {
        const x = 61 + (index % 3) * 79;
        const y = index < 3 ? 182 : 241;
        return (
          <g key={index}>
            <rect x={x} y={y} width="48" height="47" rx="8" className={pack.ground} />
            <svg x={x + 4} y={y + 3} width="40" height="40">
              <PackArt kind={pack.kind} className={cn("size-full", pack.art)} />
            </svg>
          </g>
        );
      })}
    </svg>
  );
}
