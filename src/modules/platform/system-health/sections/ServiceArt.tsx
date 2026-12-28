type TServiceArtProps = { id: string };

const artClassName = "h-auto w-full max-w-32.5";

// One drawing for each service: the API is a code window, the database a rack, email an envelope.
export function ServiceArt(props: TServiceArtProps) {
  const { id } = props;
  if (id === "api") return <CodeWindow />;
  if (id === "database") return <Racks />;
  if (id === "email") return <Envelope />;
  return <Box />;
}

function CodeWindow() {
  return (
    <svg viewBox="0 0 130 90" className={artClassName} aria-hidden="true">
      <rect x="10" y="10" width="110" height="70" rx="10" className="fill-canvas" />
      <path d="M10 28h110" strokeWidth="2" className="stroke-hairline-soft" />
      <circle cx="22" cy="19" r="3.5" className="fill-primary" />
      <path
        d="M42 44L30 55l12 11M88 44l12 11-12 11M72 40L58 70"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-ink"
      />
    </svg>
  );
}

function Racks() {
  return (
    <svg viewBox="0 0 130 90" className={artClassName} aria-hidden="true">
      {[8, 34, 60].map((top) => (
        <g key={top}>
          <rect x="20" y={top} width="90" height="22" rx="6" className="fill-canvas" />
          <circle cx="34" cy={top + 11} r="4" className="fill-primary" />
          <path
            d={`M48 ${top + 11}h48`}
            strokeWidth="4"
            strokeLinecap="round"
            className="stroke-ink"
          />
        </g>
      ))}
    </svg>
  );
}

function Envelope() {
  return (
    <svg viewBox="0 0 130 90" className={artClassName} aria-hidden="true">
      <rect x="14" y="14" width="102" height="66" rx="9" className="fill-canvas" />
      <path
        d="M18 20l47 34 47-34"
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-ink"
      />
      <circle cx="108" cy="18" r="11" className="fill-ink" />
    </svg>
  );
}

// Any other service the server lists, such as file storage.
function Box() {
  return (
    <svg viewBox="0 0 130 90" className={artClassName} aria-hidden="true">
      <rect x="22" y="14" width="86" height="66" rx="9" className="fill-canvas" />
      <path d="M22 32h86" strokeWidth="4" className="stroke-ink" />
      <path d="M52 48h26" strokeWidth="5" strokeLinecap="round" className="stroke-ink" />
      <circle cx="34" cy="23" r="3.5" className="fill-primary" />
    </svg>
  );
}
