import { formatWeekday, greetingInDhaka, todayInDhaka } from "@/lib/formatDate";

// A dashboard has no title panel: its greeting stands in the top bar of a computer.
export function ShellGreeting(props: { name: string }) {
  return (
    <div className="hidden min-w-0 lg:block">
      <h1 className="truncate text-fact">
        {greetingInDhaka()}, {props.name.split(" ")[0]}
      </h1>
      <p className="truncate text-body-sm text-muted">{formatWeekday(todayInDhaka())}</p>
    </div>
  );
}
