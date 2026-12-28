import { PackArt, type TPackKind } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";

type TShopFrontProps = { name: string; sub?: string; className?: string; awning?: string };
const goods: { kind: TPackKind; art: string; ground: string }[] = [
  { kind: "sack", art: "text-pack-amber", ground: "fill-pack-amber-soft" },
  { kind: "sack", art: "text-pack-brown", ground: "fill-pack-brown-soft" },
  { kind: "bottle", art: "text-pack-sky", ground: "fill-pack-sky-soft" },
  { kind: "box", art: "text-pack-rose", ground: "fill-pack-rose-soft" },
  { kind: "sack", art: "text-pack-amber", ground: "fill-pack-amber-soft" },
  { kind: "pouch", art: "text-pack-brown", ground: "fill-pack-brown-soft" },
];
const colours = ["fill-pack-green", "fill-pack-orange", "fill-pack-rose", "fill-pack-sky"];
export function shopAwning(name: string) {
  return colours[
    Array.from(name).reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % colours.length
  ];
}
function cut(text: string, length: number) {
  return text.length > length ? `${text.slice(0, length - 1).trimEnd()}…` : text;
}
export function ShopFront(props: TShopFrontProps) {
  const { name, sub, className, awning = "fill-primary" } = props;
  return (
    <svg
      viewBox="0 0 460 350"
      role="img"
      aria-label={sub ? `Shop front of ${name}, ${sub}` : `Shop front of ${name}`}
      className={cn("h-auto w-full", className)}
    >
      <rect
        x="40"
        y="8"
        width="380"
        height="84"
        rx="18"
        className="fill-canvas stroke-hairline-soft"
      />
      <g textAnchor="middle" className="fill-ink">
        <text x="230" y={sub ? 43 : 60} fontSize={name.length > 20 ? 23 : 30} fontWeight="600">
          {cut(name, 30)}
        </text>
        {sub ? (
          <text x="230" y="69" fontSize="16" className="fill-muted">
            {cut(sub, 48)}
          </text>
        ) : null}
      </g>
      <rect x="28" y="115" width="404" height="222" className="fill-ink" />
      <rect x="44" y="159" width="268" height="155" rx="5" className="fill-canvas" />
      <rect x="330" y="158" width="84" height="179" rx="5" className="fill-canvas" />
      <rect x="342" y="172" width="60" height="64" rx="4" className="fill-primary-soft" />
      <circle cx="393" cy="267" r="6" className="fill-primary" />
      {Array.from({ length: 8 }, (_, index) => (
        <path
          key={index}
          d={`M${10 + index * 55} 103h55v28a27.5 23 0 0 1-55 0z`}
          className={index % 2 === 0 ? awning : "fill-canvas stroke-hairline-soft"}
        />
      ))}
      {goods.map((pack, index) => {
        const x = 61 + (index % 3) * 82;
        const y = index < 3 ? 167 : 239;
        return (
          <g key={index}>
            <rect x={x} y={y} width="66" height="64" rx="10" className={pack.ground} />
            <svg x={x + 12} y={y + 8} width="43" height="48">
              <PackArt kind={pack.kind} className={cn("size-full", pack.art)} />
            </svg>
          </g>
        );
      })}
      <rect x="8" y="334" width="444" height="12" rx="6" className="fill-hairline" />
    </svg>
  );
}
