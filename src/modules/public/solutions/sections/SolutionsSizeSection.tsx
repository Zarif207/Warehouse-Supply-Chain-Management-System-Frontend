import Link from "next/link";
import type { ReactNode } from "react";

export type TSolutionsSizeCard = {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  houses: 1 | 2 | 3;
  highlighted?: boolean;
};

type TSolutionsSizeSectionProps = {
  cards: TSolutionsSizeCard[];
};

export function SolutionsSizeSection(props: TSolutionsSizeSectionProps) {
  const { cards } = props;

  return (
    <section
      aria-labelledby="solutions-size-title"
      className="border-t border-hairline bg-white text-ink"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-16 sm:px-6 lg:py-20">
        <p className="flex items-center gap-2 text-caption font-medium text-primary">
          <span aria-hidden className="h-0.5 w-3 bg-primary" />
          By size
        </p>

        <h2
          id="solutions-size-title"
          className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl"
        >
          From one storeroom to a network{" "}
          <span className="underline decoration-primary decoration-2 decoration-wavy underline-offset-4">
            of
          </span>{" "}
          <span className="relative whitespace-nowrap">
            warehouses.
            <svg
              aria-hidden
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
              className="absolute inset-x-0 -bottom-2 h-2 w-full text-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M2 6 C 40 1, 120 1, 198 5" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
        </h2>

        <div className="mt-4 overflow-hidden rounded-3xl border border-hairline">
          <SizeScene />
        </div>

        <ul className="mt-2 grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <li
              key={card.id}
              className={`flex flex-col gap-3 rounded-xl border bg-white p-6 ${
                card.highlighted ? "border-primary" : "border-hairline"
              }`}
            >
              <HouseIcon count={card.houses} />
              <h3 className="pt-2 text-body-md font-semibold">{card.title}</h3>
              <p className="text-body-sm text-muted">{card.description}</p>
              <Link
                href={card.href}
                className="mt-auto pt-2 text-caption font-semibold text-primary underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {card.linkLabel}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HouseIcon(props: { count: 1 | 2 | 3 }) {
  const { count } = props;
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinejoin: "round",
  } as const;

  return (
    <svg aria-hidden viewBox="0 0 72 36" className="h-9 w-18 text-primary">
      {count === 1 && (
        <>
          <path d="M16 34V13L36 2l20 11v21Z" {...stroke} />
          <path d="M30 34V22h12v12" {...stroke} />
        </>
      )}
      {count === 2 && (
        <>
          <path d="M3 34V14L19 5l16 9v20Z" {...stroke} className="fill-canvas" />
          <path d="M26 34V17L44 6l18 11v17Z" {...stroke} className="fill-primary/15" />
        </>
      )}
      {count === 3 && (
        <>
          <path d="M2 34V16L14 9l12 7v18Z" {...stroke} className="fill-canvas" />
          <path d="M44 34V16l12-7 12 7v18Z" {...stroke} className="fill-canvas" />
          <path d="M20 34V13L36 3l16 10v21Z" {...stroke} className="fill-primary/15" />
        </>
      )}
    </svg>
  );
}

type TIsoBlockProps = {
  x: number;
  y: number;
  a: number;
  b: number;
  h: number;
  roof: string;
  left: string;
  front: string;
  children?: ReactNode;
};

/** Isometric box. (x, y) is the left corner of the roof; children are drawn on the front wall. */
function IsoBlock(props: TIsoBlockProps) {
  const { x, y, a, b, h, roof, left, front, children } = props;
  const c = 0.866;
  const s = 0.5;
  const fx = x + a * c;
  const fy = y + a * s;
  const rx = fx + b * c;
  const ry = fy - b * s;
  const bx = x + b * c;
  const by = y - b * s;

  return (
    <g>
      <polygon points={`${x},${y} ${fx},${fy} ${fx},${fy + h} ${x},${y + h}`} fill={left} />
      <polygon points={`${fx},${fy} ${rx},${ry} ${rx},${ry + h} ${fx},${fy + h}`} fill={front} />
      <polygon points={`${x},${y} ${bx},${by} ${rx},${ry} ${fx},${fy}`} fill={roof} />
      <g transform={`translate(${fx} ${fy}) skewY(-30)`}>{children}</g>
    </g>
  );
}

function Tree(props: { x: number; y: number }) {
  const { x, y } = props;

  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + 10} stroke="#6b5a45" strokeWidth="2" />
      <circle cx={x} cy={y - 2} r="6.5" fill="#2fae5d" />
      <circle cx={x - 2} cy={y - 4} r="3" fill="#5fd18a" />
    </g>
  );
}

function Truck(props: { x: number; y: number }) {
  const { x, y } = props;

  return (
    <g transform={`translate(${x} ${y}) rotate(-16)`}>
      <rect width="22" height="9" rx="1.5" fill="#f4f4f2" />
      <rect y="6" width="22" height="3" fill="#e11d2e" />
      <rect x="22" y="2.5" width="7" height="6.5" rx="1.5" fill="#f4f4f2" />
      <circle cx="6" cy="10" r="2" fill="#26323a" />
      <circle cx="24" cy="10" r="2" fill="#26323a" />
    </g>
  );
}

function Car(props: { x: number; y: number; color: string }) {
  const { x, y, color } = props;

  return (
    <g transform={`translate(${x} ${y}) rotate(-16)`}>
      <rect width="14" height="6" rx="2" fill={color} />
      <rect x="4" y="-2" width="6" height="3" rx="1" fill={color} />
      <circle cx="3.5" cy="7" r="1.6" fill="#26323a" />
      <circle cx="10.5" cy="7" r="1.6" fill="#26323a" />
    </g>
  );
}

function SizeScene() {
  return (
    <svg
      role="img"
      aria-label="Illustration of a small shop, a two-warehouse site and a large five-warehouse site along a road"
      viewBox="0 0 832 256"
      preserveAspectRatio="xMidYMid slice"
      className="block h-56 w-full sm:h-auto"
    >
      <rect width="832" height="256" fill="#c9e2a0" />
      <polygon points="0,0 90,0 0,22" fill="#f3f3ef" />

      {/* road */}
      <polygon points="0,250 832,14 832,42 0,278" fill="#3b3d42" />
      <line
        x1="0"
        y1="264"
        x2="832"
        y2="28"
        stroke="white"
        strokeWidth="1.5"
        strokeDasharray="8 6"
      />
      <line x1="0" y1="251" x2="832" y2="15" stroke="#d6d6d6" strokeWidth="1" />

      {/* trees behind buildings */}
      <Tree x={118} y={150} />
      <Tree x={286} y={130} />
      <Tree x={330} y={86} />
      <Tree x={702} y={36} />

      {/* shop */}
      <IsoBlock x={190} y={140} a={22} b={34} h={22} roof="#e8892b" left="#e3cfa0" front="#efe0b8">
        <rect x="6" y="-8" width="18" height="7" rx="1" fill="white" />
        <text x="15" y="-2.8" textAnchor="middle" fontSize="5" fontWeight="700" fill="#26323a">
          Shop
        </text>
        <rect x="9" y="8" width="11" height="14" fill="#55606a" />
      </IsoBlock>

      {/* two warehouses */}
      <IsoBlock x={340} y={95} a={40} b={64} h={30} roof="#6b6e72" left="#b9b6b0" front="#cfccc6">
        <rect x="8" y="-11" width="40" height="7" rx="1" fill="#e11d2e" />
        <text x="28" y="-5.8" textAnchor="middle" fontSize="5" fontWeight="700" fill="white">
          2 warehouses
        </text>
        <rect x="8" y="12" width="12" height="18" fill="#7d8186" />
        <rect x="34" y="12" width="12" height="18" fill="#7d8186" />
      </IsoBlock>

      {/* up to five warehouses */}
      <IsoBlock x={470} y={30} a={60} b={100} h={40} roof="#6b6e72" left="#b9b6b0" front="#cfccc6">
        <rect x="18" y="-18" width="52" height="8" rx="1" fill="#111" />
        <text x="44" y="-12.2" textAnchor="middle" fontSize="5" fontWeight="700" fill="white">
          Up to 5 warehouses
        </text>
        <rect x="12" y="20" width="11" height="20" fill="#7d8186" />
        <rect x="38" y="20" width="11" height="20" fill="#7d8186" />
        <rect x="64" y="20" width="11" height="20" fill="#7d8186" />
      </IsoBlock>

      {/* traffic */}
      <Truck x={296} y={176} />
      <Truck x={336} y={166} />
      <Car x={470} y={131} color="#f59e0b" />
      <Car x={540} y={110} color="#2f6bd6" />
      <Truck x={650} y={78} />

      {/* trees in front */}
      <Tree x={134} y={196} />
      <Tree x={395} y={208} />
      <Tree x={372} y={228} />
      <Tree x={595} y={130} />
    </svg>
  );
}
