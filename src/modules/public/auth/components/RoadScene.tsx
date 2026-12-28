import { useId, type ReactNode } from "react";

// The road is at y = 824 of the drawing; everything stands on it. The box is cut to the part above
// the road and grows with the space it gets.
const ROAD = 824;
const curve = "M112-5V24C112 43 98 50 79 50S46 57 46 76V105";
const cab = "M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z";

type TRoadSceneProps = {
  kind: keyof typeof scenes;
  // The name on the company's warehouse.
  company?: string;
};

// The truck of the logo in ten situations, one for each signed-out page. It says in a picture what
// the headline says in words, so screen readers skip it.
export function RoadScene(props: TRoadSceneProps) {
  const { kind, company = "" } = props;

  return (
    <svg
      viewBox="0 414 820 410"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
      className="ml-auto block h-full w-auto overflow-visible lg:ml-0 lg:w-full"
    >
      {scenes[kind](company)}
    </svg>
  );
}

const scenes = {
  // Log in: the truck pulls up to the form.
  arrive: () => <Truck x={40} width={680} load={<Containers />} />,
  // Register: the first load goes on.
  load: () => <Truck x={44} width={540} load={<Landing />} />,
  // Confirm the email: stopped at the gate.
  gate: () => (
    <>
      <Truck x={48} width={580} load={<Containers />} />
      <Gate />
    </>
  ),
  // Create the company: the first stop gets the name that is being typed.
  company: (name: string) => (
    <>
      <Warehouse x={448} width={322} height={330} name={name || "Your company"} fontSize={36} />
      <Truck x={40} width={380} load={<Containers />} />
    </>
  ),
  // Staff invitation: the door is open.
  open: (name: string) => (
    <>
      <Warehouse x={410} width={370} height={410} name={name} fontSize={40} isOpen />
      <Truck x={36} width={350} load={<Containers />} />
    </>
  ),
  // Supplier invitation: from their door to the company's.
  delivery: (name: string) => (
    <>
      <Warehouse x={30} width={208} height={270} name="You" fontSize={27} />
      <Warehouse x={566} width={208} height={270} name={name} fontSize={27} />
      <Truck x={256} width={292} load={<Containers />} />
    </>
  ),
  // Forgot password: the load is locked.
  locked: () => <Truck x={40} width={640} load={<Padlock />} />,
  // Link sent: a letter is on its way.
  letter: () => <Truck x={160} width={600} load={<Letter />} />,
  // New password: the lock is open.
  unlocked: () => <Truck x={40} width={640} load={<Padlock isOpen />} />,
  // Old link: the road stops here.
  broken: () => (
    <>
      <Truck x={36} width={480} load={<Containers />} />
      <path d="M548 823H704L640 1030H484z" className="fill-primary" />
    </>
  ),
};

function Truck(props: { x: number; width: number; load: ReactNode }) {
  const { x, width, load } = props;
  const scale = width / 232;

  return (
    <g className="animate-arrive motion-reduce:animate-none">
      <g transform={`translate(${x} ${ROAD - 133.5 * scale}) scale(${scale})`}>
        <g transform="translate(0 10)">{load}</g>
        <path d={cab} className="fill-canvas" />
        <path d="M178 50H191.5L206 72H178z" className="fill-primary" />
        {[40, 194].map((wheel) => (
          <g key={wheel}>
            <circle cx={wheel} cy="118" r="19.5" className="fill-primary" />
            <circle
              cx={wheel}
              cy="118"
              r="11"
              strokeWidth="9"
              className="fill-primary stroke-ink"
            />
          </g>
        ))}
      </g>
    </g>
  );
}

// The two containers of the logo. The gaps are cut out, so no colour shows along the curve.
function Containers() {
  const id = useId();

  return (
    <>
      <defs>
        <clipPath id={`${id}-first`}>
          <path d={`${curve}H-5V-5z`} />
        </clipPath>
        <mask id={`${id}-gaps`} maskUnits="userSpaceOnUse" x="-5" y="-5" width="170" height="110">
          <rect width="158" height="100" rx="12" fill="white" />
          <g fill="none" stroke="black">
            <path d={curve} strokeWidth="9" />
            <path d="M-5 33.5H165M-5 66.5H165" strokeWidth="5" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-gaps)`}>
        <rect width="158" height="100" className="fill-ink" />
        <rect width="158" height="100" clipPath={`url(#${id}-first)`} className="fill-canvas" />
      </g>
    </>
  );
}

function Landing() {
  return (
    <>
      <g transform="translate(0 -46)">
        <Containers />
      </g>
      <rect y="86" width="158" height="14" rx="6" className="fill-ink" />
    </>
  );
}

function Padlock(props: { isOpen?: boolean }) {
  const { isOpen = false } = props;

  return (
    <>
      <rect width="158" height="100" rx="12" className="fill-ink" />
      <g transform="translate(79 56)" fill="none" strokeWidth="7" strokeLinecap="round">
        <path
          d={`M-14-6V-19A14 14 0 0 1 ${isOpen ? "13-24" : "14-19V-6"}`}
          className="stroke-canvas"
        />
        <rect x="-24" y="-8" width="48" height="36" rx="9" className="fill-canvas" />
        <path d="M0 5V14" className="stroke-ink" />
      </g>
    </>
  );
}

function Letter() {
  return (
    <>
      <rect width="158" height="100" rx="12" className="fill-canvas" />
      <path
        d="M14 16L70 57A15 15 0 0 0 88 57L144 16"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
    </>
  );
}

// The arm runs on behind the white panel, however wide the pink side is.
function Gate() {
  return (
    <>
      <rect x="668" y="622" width="34" height="202" rx="8" className="fill-ink" />
      <rect x="650" y="652" width="1200" height="30" rx="15" className="fill-canvas" />
      {Array.from({ length: 18 }, (_, index) => (
        <path
          key={index}
          transform={`translate(${700 + index * 62} 652)`}
          d="M0 0h30l-14 30h-30z"
          className="fill-ink"
        />
      ))}
    </>
  );
}

type TWarehouseProps = {
  x: number;
  width: number;
  height: number;
  name: string;
  fontSize: number;
  isOpen?: boolean;
};

// Five boxes seen through the open door: column, row, colour.
const boxes = [
  [0, 1, "fill-primary"],
  [1, 1, "fill-ink"],
  [2, 1, "fill-primary"],
  [0, 2, "fill-ink"],
  [1, 2, "fill-primary"],
] as const;

function Warehouse(props: TWarehouseProps) {
  const { x, width, height, name, fontSize, isOpen = false } = props;
  const top = ROAD - height;
  const door = { width: width * (isOpen ? 0.76 : 0.62), top: top + 92, height: height - 92 };
  const doorX = x + (width - door.width) / 2;
  const box = door.width * 0.27;

  return (
    <>
      <path
        d={`M${x} ${ROAD}V${top + 14}a14 14 0 0 1 14-14h${width - 28}a14 14 0 0 1 14 14V${ROAD}z`}
        className="fill-canvas"
      />
      <text
        x={x + width / 2}
        y={top + 60}
        textAnchor="middle"
        fontSize={fittingSize(name, width, fontSize)}
        className="fill-ink font-bold tracking-tight max-lg:hidden"
      >
        {shorten(name)}
      </text>
      <rect
        x={doorX}
        y={door.top}
        width={door.width}
        height={door.height}
        className={isOpen ? "fill-picture" : "fill-ink"}
      />
      {isOpen ? (
        <>
          <rect x={doorX} y={door.top} width={door.width} height="20" className="fill-ink" />
          {boxes.map(([column, row, color]) => (
            <rect
              key={`${column}-${row}`}
              x={doorX + door.width * (0.08 + column * 0.3)}
              y={ROAD - row * (box + 5)}
              width={box}
              height={box}
              rx="6"
              className={color}
            />
          ))}
        </>
      ) : (
        <path
          d={[1, 2, 3, 4]
            .map((n) => `M${doorX} ${door.top + (door.height / 5) * n}h${door.width}`)
            .join("")}
          strokeWidth="4"
          className="stroke-canvas"
        />
      )}
    </>
  );
}

const MAX_LETTERS = 24;

function shorten(name: string): string {
  return name.length > MAX_LETTERS ? `${name.slice(0, MAX_LETTERS - 1).trimEnd()}…` : name;
}

// A long name gets smaller letters, so it stays inside the wall. A bold letter is about 0.56em wide.
function fittingSize(name: string, width: number, size: number): number {
  return Math.min(size, (width * 0.88) / (Math.max(shorten(name).length, 1) * 0.56));
}
