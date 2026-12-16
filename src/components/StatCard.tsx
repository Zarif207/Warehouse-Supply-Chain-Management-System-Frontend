import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";

type TStatCardProps = {
  label: string;
  value: string;
  hint: string;
  // When set, the whole card links to the page that solves the problem.
  href?: string;
  // A problem figure turns red.
  isProblem?: boolean;
};

const cardStyles = "flex h-full flex-col gap-2 rounded-md border border-hairline bg-canvas p-6";

export function StatCard(props: TStatCardProps) {
  const { label, value, hint, href, isProblem = false } = props;

  const content = (
    <>
      <span className="text-caption text-muted">{label}</span>
      <span className={cn("text-display-md", isProblem && "text-error-strong")}>{value}</span>
      <span className="text-body-sm text-muted">{hint}</span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        prefetch={false}
        className={cn(cardStyles, "transition-shadow hover:shadow-float")}
      >
        {content}
      </Link>
    );
  }

  return <div className={cardStyles}>{content}</div>;
}
