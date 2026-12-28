import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Table(props: ComponentProps<"table">) {
  const { className, ...rest } = props;
  return (
    <div className="relative w-full overflow-x-auto rounded-md bg-canvas">
      <table className={cn("w-full text-left text-body-sm", className)} {...rest} />
    </div>
  );
}

export function TableHeader(props: ComponentProps<"thead">) {
  const { className, ...rest } = props;
  return <thead className={cn("border-b border-hairline-soft", className)} {...rest} />;
}

export function TableBody(props: ComponentProps<"tbody">) {
  return <tbody {...props} />;
}

export function TableRow(props: ComponentProps<"tr">) {
  const { className, ...rest } = props;
  return (
    <tr className={cn("border-b border-hairline-soft last:border-b-0", className)} {...rest} />
  );
}

export function TableHead(props: ComponentProps<"th">) {
  const { className, ...rest } = props;
  return (
    <th scope="col" className={cn("px-4 py-3 text-caption text-muted", className)} {...rest} />
  );
}

export function TableCell(props: ComponentProps<"td">) {
  const { className, ...rest } = props;
  return <td className={cn("px-4 py-4 text-ink", className)} {...rest} />;
}
