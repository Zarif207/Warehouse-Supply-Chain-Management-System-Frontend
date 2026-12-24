import { TourStop } from "./TourStop";

const counts = [
  ["Arrived", "100"],
  ["Good", "96"],
  ["Damaged", "4"],
];

export function ReceivingStop() {
  return (
    <TourStop
      id="receive"
      kicker="Stop 1 · Dock"
      title={
        <>
          Buy it, then <span className="site-mark">check it.</span>
        </>
      }
      text="Every delivery is checked against its purchase order before it reaches a shelf. Good stock is shelved; damaged stock goes to quarantine and the supplier is paid only for good pieces."
      points={[
        "Good, damaged and missing counted separately",
        "Batch and expiry recorded on arrival",
        "Short and late deliveries flagged automatically",
      ]}
      scene={{
        name: "dock",
        label: "A truck backing into the receiving dock",
        caption: "Live: PO-1042 at Dock 1",
      }}
    >
      <div className="flex flex-col gap-4 rounded-lg border border-hairline bg-canvas p-6 shadow-float">
        <p className="flex justify-between gap-3 font-semibold">
          PO-1042 · Sunline Beverages <span className="text-muted">At dock 2</span>
        </p>
        <p className="grid grid-cols-3 gap-3 text-center">
          {counts.map(([label, value]) => (
            <span key={label} className="rounded-md bg-surface-soft p-4">
              <span className="block text-caption-sm text-muted">{label}</span>
              <span className="text-display-lg">{value}</span>
            </span>
          ))}
        </p>
        <ul className="flex flex-col gap-2 text-body-sm">
          <li>✓ Packaging intact</li>
          <li>✓ Expiry more than 60 days away</li>
          <li className="text-site-strong">4 cases crushed: moved to quarantine</li>
        </ul>
      </div>
    </TourStop>
  );
}
