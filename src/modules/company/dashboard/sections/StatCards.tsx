import { StatCard } from "@/components/StatCard";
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
          <StatCard
            label={stat.label}
            value={stat.value}
            hint={stat.hint}
            href={`${base}/${stat.segment}`}
            isProblem={stat.isProblem}
          />
        </li>
      ))}
    </ul>
  );
}
