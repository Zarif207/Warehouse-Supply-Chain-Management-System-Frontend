import { cn } from "@/lib/cn";
import { CHECK_PATH, LineIcon } from "@/modules/public/ui/LineIcon";

type TCheckListProps = {
  items: string[];
  className?: string;
  iconClassName?: string;
};

export function CheckList(props: TCheckListProps) {
  const { items, className, iconClassName } = props;

  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <LineIcon path={CHECK_PATH} className={cn("mt-0.5 text-primary", iconClassName)} />
          {item}
        </li>
      ))}
    </ul>
  );
}
