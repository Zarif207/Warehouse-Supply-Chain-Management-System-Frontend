import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { formatBdt, formatCount } from "../format";
import type { TDashboardStat } from "../dashboard.types";

type TStatCardsProps = {
  stats: TDashboardStat[];
  base: string;
};

export function StatCards(props: TStatCardsProps) {
  const { stats, base } = props;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <li key={stat.id}>
          <StatCard stat={stat} href={`${base}/${stat.segment}`} />
        </li>
      ))}
    </ul>
  );
}

type TStatCardProps = {
  stat: TDashboardStat;
  href: string;
};

function StatCard(props: TStatCardProps) {
  const { stat, href } = props;
  const value = stat.unit === "bdt" ? formatBdt(stat.value) : formatCount(stat.value);
  const isProblem = stat.isProblem === true && stat.value > 0;

  return (
    <Link
      href={href}
      prefetch={false}
      className="flex h-full flex-col gap-2 rounded-md border border-hairline bg-canvas p-6 transition-shadow hover:shadow-float"
    >
      <span className="text-caption text-muted">{stat.label}</span>
      <span className={cn("text-display-md", isProblem && "text-error-strong")}>{value}</span>
      <span className="text-body-sm text-muted">{stat.hint}</span>
    </Link>
  );
}
