import type { ReactNode } from "react";

type TAuthHeadingProps = {
  title: string;
  line?: ReactNode;
  // A small word above the title, such as "Step 1 of 3".
  eyebrow?: string;
};

export function AuthHeading(props: TAuthHeadingProps) {
  const { title, line, eyebrow } = props;

  return (
    <div className="flex flex-col gap-2">
      {eyebrow ? <p className="pb-2 text-label text-muted">{eyebrow}</p> : null}
      <h1 className="text-3xl font-bold text-balance text-ink">{title}</h1>
      {line ? <p className="text-body-md text-pretty text-muted">{line}</p> : null}
    </div>
  );
}
