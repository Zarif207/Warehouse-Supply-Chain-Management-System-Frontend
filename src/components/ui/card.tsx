import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Card(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return (
    <div
      className={cn("rounded-md border border-hairline bg-canvas text-ink", className)}
      {...rest}
    />
  );
}

export function CardHeader(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return <div className={cn("flex flex-col gap-1 p-6 pb-0", className)} {...rest} />;
}

export function CardTitle(props: ComponentProps<"h3">) {
  const { className, ...rest } = props;
  return <h3 className={cn("text-title-md", className)} {...rest} />;
}

export function CardDescription(props: ComponentProps<"p">) {
  const { className, ...rest } = props;
  return <p className={cn("text-body-sm text-muted", className)} {...rest} />;
}

export function CardContent(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return <div className={cn("p-6", className)} {...rest} />;
}

export function CardFooter(props: ComponentProps<"div">) {
  const { className, ...rest } = props;
  return <div className={cn("flex items-center gap-3 p-6 pt-0", className)} {...rest} />;
}
