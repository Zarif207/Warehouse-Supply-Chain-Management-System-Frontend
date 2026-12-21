import { TourStop } from "./TourStop";

const states = ["Draft", "In transit", "Received with a difference"];

export function TransferStop() {
  return (
    <TourStop
      id="transfer"
      kicker="Stop 5 · On the road"
      title={
        <>
          20 leave. 19 arrive. <span className="site-mark">You&apos;ll know.</span>
        </>
      }
      text="Transfers go Draft, In transit, Received. Stock on the road belongs to neither building, and any difference is reported and the owner is told."
      scene={{
        name: "transfer",
        label: "A truck driving between two warehouses",
        caption: "TR-221 · Dhaka → Chattogram",
      }}
    >
      <div className="flex flex-col gap-5 rounded-lg border border-hairline bg-canvas p-6">
        <ol className="flex flex-wrap gap-2 text-caption font-semibold">
          {states.map((state) => (
            <li key={state} className="rounded-full bg-surface-soft px-3 py-1.5">
              {state}
            </li>
          ))}
        </ol>
        <p className="flex items-center gap-4 text-display-md">
          20 leave
          <span className="h-0.5 flex-1 bg-site" aria-hidden="true" />
          19 arrive
        </p>
        <p className="rounded-md bg-site-tint p-4 text-body-sm">
          1 box missing on TR-117 · difference report sent to the owner
        </p>
      </div>
    </TourStop>
  );
}
