import type { ReactNode } from "react";

type TShowIfProps = { condition: boolean; children: ReactNode };

// The children are created even when the condition is false, and TypeScript does not narrow inside
// them. When they read a value that can be missing, use `?.` there or return early instead.
export function ShowIf(props: TShowIfProps) {
  const { condition, children } = props;
  return condition ? children : null;
}
