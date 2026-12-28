import { Warehouse } from "lucide-react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { areaPoints, placeOf } from "../city-areas";

export type TPin = {
  key: string;
  area: string | null;
  // The number or the initial inside the pin.
  text: string;
  // Read out and shown on hover.
  name: string;
  fill: string;
  isBig?: boolean;
  caption?: string;
};

type TCityMapProps = {
  pins: TPin[];
  selectedKey?: string | null;
  onSelect?: (key: string) => void;
  className?: string;
  warehouseName?: string;
};

// Pins of one area stand beside each other instead of on top of each other.
const offsets = [
  [0, 0],
  [46, 18],
  [-46, 18],
  [24, -44],
  [-24, -44],
  [50, -28],
  [-50, -28],
  [0, 44],
];

const roads = [
  "M0 190 C110 280 170 380 330 410 S600 400 800 370",
  "M440 0 C430 160 380 260 390 390 S470 600 640 800",
  "M660 0 C640 180 610 330 560 450 S480 640 440 720",
  "M0 530 C160 490 290 530 420 545 S660 550 800 575",
];

const lanes = [
  "M90 180 C230 150 390 160 640 180",
  "M70 330 C170 350 240 390 320 408",
  "M140 620 C280 640 380 690 470 680 S600 700 660 760",
];

function radiusOf(pin: TPin) {
  return pin.isBig ? 40 : 26;
}

export function CityMap(props: TCityMapProps) {
  const { pins, selectedKey, onSelect, className, warehouseName } = props;
  const used = new Map<string, number>();
  const placed = pins.flatMap((pin) => {
    const place = placeOf(pin.area);
    if (!place) return [];
    const index = used.get(place.name) ?? 0;
    used.set(place.name, index + 1);
    const [dx, dy] = offsets[index % offsets.length];
    return [{ ...pin, place: place.name, x: place.x + dx, y: place.y + dy }];
  });
  const outside = pins.filter((pin) => !placeOf(pin.area));
  // An area's name stands under the pins that sit on it, never behind them.
  const labels = areaPoints
    .filter(
      (area) =>
        ["Shyamoli", "Azimpur"].includes(area.name) ||
        placed.some((pin) => pin.place === area.name),
    )
    .map((area) => {
      const above = placed.filter(
        (pin) => pin.place === area.name && Math.abs(pin.x - area.x) < 40,
      );
      const y = Math.max(area.y + 52, ...above.map((pin) => pin.y + radiusOf(pin) + 36));
      return { name: area.name, x: area.x, y };
    });

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <svg
        viewBox="0 0 800 800"
        className="aspect-square w-full flex-1 rounded-sm bg-surface-strong"
        aria-label="Drawn map of the delivery areas"
      >
        <path
          d="M690 0H800V800H720C740 560 660 420 700 260S690 70 690 0z"
          className="fill-pack-sky-soft"
        />
        <path d="M0 620C80 700 200 720 330 720S520 750 560 800H0z" className="fill-pack-sky-soft" />
        <ellipse cx="300" cy="90" rx="95" ry="80" className="fill-pack-green-soft" />
        <ellipse cx="465" cy="530" rx="45" ry="36" className="fill-pack-green-soft" />
        <path
          d="M495 250C540 320 450 390 530 470S560 560 545 600"
          fill="none"
          strokeWidth="24"
          strokeLinecap="round"
          className="stroke-pack-sky-soft"
        />
        {roads.map((road) => (
          <path
            key={road}
            d={road}
            fill="none"
            strokeWidth="18"
            strokeLinecap="round"
            className="stroke-canvas"
          />
        ))}
        {lanes.map((lane) => (
          <path
            key={lane}
            d={lane}
            fill="none"
            strokeWidth="9"
            strokeLinecap="round"
            className="stroke-canvas"
          />
        ))}
        <g>
          <title>Warehouse</title>
          <rect
            x="366"
            y="396"
            width="56"
            height="56"
            rx="14"
            strokeWidth="5"
            className="fill-ink stroke-canvas"
          />
          <Warehouse x="378" y="408" width="32" height="32" className="text-canvas" />
        </g>
        <ShowIf condition={warehouseName !== undefined}>
          <text x="394" y="486" textAnchor="middle" fontSize="22" className="fill-muted">
            {warehouseName}
          </text>
        </ShowIf>
        {placed.map((pin) => {
          const radius = radiusOf(pin);
          const isSelected = pin.key === selectedKey;
          // The caption goes below the area's name.
          const nameAt = labels.find((area) => area.name === pin.place)?.y ?? 0;
          return (
            <g
              key={pin.key}
              role={onSelect ? "button" : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-label={pin.name}
              aria-pressed={onSelect ? isSelected : undefined}
              onClick={() => onSelect?.(pin.key)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") onSelect?.(pin.key);
              }}
              className={cn(onSelect && "cursor-pointer")}
            >
              <title>{pin.name}</title>
              <path d={`M${pin.x - 10} ${pin.y + radius - 4}l10 16 10-16z`} className={pin.fill} />
              <circle
                cx={pin.x}
                cy={pin.y}
                r={radius}
                strokeWidth={isSelected ? 8 : 5}
                className={cn(pin.fill, isSelected ? "stroke-primary-soft" : "stroke-canvas")}
              />
              <text
                x={pin.x}
                y={pin.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={pin.isBig ? 34 : 24}
                className="fill-canvas font-semibold"
              >
                {pin.text}
              </text>
              <ShowIf condition={pin.caption !== undefined}>
                <text
                  x={pin.x}
                  y={Math.max(pin.y + radius + 46, nameAt + 32)}
                  textAnchor="middle"
                  fontSize="26"
                  strokeWidth="8"
                  paintOrder="stroke"
                  className="fill-ink stroke-canvas font-semibold"
                >
                  {pin.caption}
                </text>
              </ShowIf>
            </g>
          );
        })}
        {labels.map((area) => (
          <text
            key={area.name}
            x={area.x}
            y={area.y}
            textAnchor="middle"
            fontSize="22"
            strokeWidth="6"
            paintOrder="stroke"
            className="pointer-events-none fill-muted stroke-surface-strong"
          >
            {area.name}
          </text>
        ))}
      </svg>
      <ShowIf condition={outside.length > 0}>
        <p className="text-caption-sm text-muted">
          Not on the map: {outside.map((pin) => pin.name).join(", ")}
        </p>
      </ShowIf>
    </div>
  );
}
