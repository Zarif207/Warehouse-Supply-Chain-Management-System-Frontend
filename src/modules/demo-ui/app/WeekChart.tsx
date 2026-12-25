import { PanelHeading } from "../kit/Headings";
import { Panel } from "../kit/Panel";

const days = [
  { day: "Sun", received: 0, shipped: 410 },
  { day: "Mon", received: 0, shipped: 95 },
  { day: "Tue", received: 0, shipped: 690 },
  { day: "Wed", received: 0, shipped: 490 },
  { day: "Thu", received: 726, shipped: 331 },
  { day: "Fri", received: 0, shipped: 540 },
  { day: "Today", received: 935, shipped: 0 },
];
const MAX = 1000;

export function WeekChart() {
  return (
    <Panel>
      <PanelHeading title="Pieces in and out" description="Last 7 days" />
      <div className="flex gap-6 text-body-sm text-muted" aria-hidden="true">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-xs bg-link" />
          Received
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-xs bg-primary" />
          Shipped
        </span>
      </div>
      <ul className="flex items-end gap-2">
        {days.map((day) => (
          <li
            key={day.day}
            className="flex min-w-0 flex-1 flex-col gap-2 text-center text-caption text-muted"
          >
            <span className="sr-only">{`${day.day}: ${day.received} received, ${day.shipped} shipped`}</span>
            <span
              className="flex h-40 items-end justify-center gap-1 border-b border-hairline"
              aria-hidden="true"
            >
              <Bar value={day.received} color="bg-link" />
              <Bar value={day.shipped} color="bg-primary" />
            </span>
            <span aria-hidden="true">{day.day}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Bar(props: { value: number; color: string }) {
  if (props.value === 0) return null;
  return (
    <span
      title={`${props.value} pieces`}
      className={`w-5 rounded-t-xs ${props.color}`}
      style={{ height: `${(props.value / MAX) * 100}%` }}
    />
  );
}
