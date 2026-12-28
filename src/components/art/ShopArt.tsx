import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

export type TArtProduct = { name: string; category: string | null };

type TShopArtProps = {
  // A text colour class for the awning, for example the colour of that shop.
  awning: string;
  // Up to three products in the window.
  goods?: TArtProduct[];
  // The shutter is down over the window and the door.
  isClosed?: boolean;
  className?: string;
};

const stripes = [0, 1, 2, 3, 4];
const sideRoom = [0, 24, 12, 0];

// A small shop with an awning and goods in its window. The name stands beside it, not on it.
export function ShopArt(props: TShopArtProps) {
  const { awning, goods = [], isClosed = false, className } = props;
  const shown = goods.slice(0, 3);

  return (
    <svg viewBox="0 0 150 104" aria-hidden="true" className={cn("h-auto shrink-0", className)}>
      <rect x="8" y="24" width="134" height="80" className="fill-ink" />
      <rect x="18" y="50" width="78" height="42" className="fill-canvas" />
      <rect x="104" y="50" width="28" height="54" className="fill-canvas" />
      {shown.map((product, index) => (
        <svg
          key={product.name}
          x={22 + index * 24 + sideRoom[shown.length]}
          y="58"
          width="30"
          height="30"
        >
          <PackArt
            kind={packKindOf(product.name, product.category ?? "")}
            className={cn("size-full", toneOf(product.name).art)}
          />
        </svg>
      ))}
      {isClosed ? (
        <g>
          <rect x="18" y="50" width="114" height="54" className="fill-surface-strong" />
          {[58, 68, 78, 88, 98].map((y) => (
            <rect key={y} x="18" y={y} width="114" height="3" className="fill-muted-soft" />
          ))}
        </g>
      ) : null}
      <g fill="currentColor" className={awning}>
        {stripes.map((index) => {
          const left = index * 30;
          return (
            <path
              key={index}
              d={`M${index === 0 ? 6 : left} 0H${left + (index === 4 ? 24 : 30)}L${left + 30} 26v8a15 10 0 0 1-30 0v-8z`}
              className={cn(index % 2 === 1 && "fill-canvas")}
            />
          );
        })}
      </g>
    </svg>
  );
}
