import { formatCount } from "@/lib/formatNumber";

type TArrivalBarProps = { good: number; damaged: number; outstanding: number };

// How much of an order is here, broken or still to come, to scale.
export function ArrivalBar(props: TArrivalBarProps) {
  const { good, damaged, outstanding } = props;
  const parts = [
    { key: "good", value: good, color: "bg-success" },
    { key: "damaged", value: damaged, color: "bg-error-strong" },
    { key: "outstanding", value: outstanding, color: "bg-hairline" },
  ].filter((part) => part.value > 0);

  return (
    <div
      role="img"
      aria-label={`${formatCount(good)} good, ${formatCount(damaged)} broken, ${formatCount(outstanding)} still to come`}
      className="flex h-8 gap-1 overflow-hidden rounded-sm"
    >
      {parts.map((part) => (
        <span key={part.key} className={part.color} style={{ flexGrow: part.value }} />
      ))}
    </div>
  );
}
