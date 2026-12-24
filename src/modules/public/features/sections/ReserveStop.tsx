import { TourStop } from "./TourStop";

const stock = [
  ["On hand", "96"],
  ["Reserved", "34"],
  ["Available", "62"],
];

export function ReserveStop() {
  return (
    <TourStop
      id="reserve"
      kicker="Stop 3 · Orders"
      title={
        <>
          Two orders. One last carton. <span className="site-mark">One winner.</span>
        </>
      }
      text="When two orders are confirmed for the last carton at the same moment, exactly one succeeds and the other is told the stock is short. Confirmed orders reserve their stock, so nothing is promised twice."
    >
      <div className="flex flex-col gap-3">
        <p className="rounded-md border border-success-border bg-success-soft p-4">
          <strong>SO-5540</strong> confirmed: last carton of Sugar 1kg reserved
        </p>
        <p className="rounded-md border border-site-tint bg-canvas p-4">
          <strong>SO-5541</strong> confirmed 0.3 seconds later: 1 carton short
        </p>
        <p className="grid grid-cols-3 gap-3 text-center">
          {stock.map(([label, value]) => (
            <span key={label} className="rounded-md bg-surface-soft p-4">
              <span className="block text-caption-sm text-muted">{label}</span>
              <span className="text-display-lg">{value}</span>
            </span>
          ))}
        </p>
      </div>
    </TourStop>
  );
}
