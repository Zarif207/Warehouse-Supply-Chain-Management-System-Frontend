import { cn } from "@/lib/cn";

type TPhoneTask = {
  count: string;
  label: string;
  tone: "primary" | "highlight" | "success";
};

type TPhonePreviewProps = {
  tasks: TPhoneTask[];
  className?: string;
};

const TONE_CLASSES: Record<TPhoneTask["tone"], string> = {
  primary: "bg-primary",
  highlight: "bg-highlight",
  success: "bg-success",
};

// Decorative sample of the staff dashboard on a phone. The parent hides it from screen readers.
export function PhonePreview(props: TPhonePreviewProps) {
  const { tasks, className } = props;

  return (
    <div className={cn("w-52 rounded-4xl bg-ink p-2.5 text-ink shadow-float", className)}>
      <div className="overflow-clip rounded-3xl bg-surface-soft text-xs">
        <p className="bg-primary px-3 pt-5 pb-2.5 text-center font-semibold text-on-primary">
          Dashboard
        </p>
        <div className="flex flex-col gap-2 p-2.5">
          <p className="font-semibold">Sales activity</p>
          {tasks.map((task) => (
            <div key={task.label} className="flex items-center gap-2 rounded-sm bg-canvas p-2">
              <span className={cn("size-5 rounded-full", TONE_CLASSES[task.tone])} />
              <span>
                <strong className="block">{task.count}</strong>
                <span className="text-muted">{task.label}</span>
              </span>
            </div>
          ))}
          <p className="font-semibold">Inventory summary</p>
          <div className="grid grid-cols-2 gap-2">
            <PhoneTotal label="In hand" value="13,215" className="border-primary" />
            <PhoneTotal label="To receive" value="168" className="border-highlight" />
          </div>
        </div>
        <div className="grid grid-cols-5 justify-items-center border-t border-hairline bg-canvas py-3">
          <span className="size-3.5 rounded-sm bg-primary" />
          <span className="size-3.5 rounded-sm bg-border-strong" />
          <span className="size-3.5 rounded-sm bg-border-strong" />
          <span className="size-3.5 rounded-sm bg-border-strong" />
          <span className="size-3.5 rounded-sm bg-border-strong" />
        </div>
      </div>
    </div>
  );
}

type TPhoneTotalProps = {
  label: string;
  value: string;
  className: string;
};

function PhoneTotal(props: TPhoneTotalProps) {
  const { label, value, className } = props;

  return (
    <div className={cn("rounded-sm border-l-4 bg-canvas p-2", className)}>
      <span className="block text-muted">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
