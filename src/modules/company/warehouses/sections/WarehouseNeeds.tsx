import { ArrowRight, Clock, Inbox, Rows3, ShieldAlert, type LucideIcon } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { getShelves } from "../warehouse-structure";
import type { TWarehouseMap } from "../warehouses.types";

type TWarehouseNeedsProps = { map: TWarehouseMap; base: string };

export function WarehouseNeeds(props: TWarehouseNeedsProps) {
  const { map, base } = props;
  const shelves = getShelves(map.zones);
  const special = (type: string) =>
    map.specialLocations.find((location) => location.type === type)?.pieces ?? 0;

  const cards: TNeed[] = [
    {
      icon: Inbox,
      tone: "bg-warning-soft text-warning",
      value: special("RECEIVING"),
      text: "pieces wait at RCV",
      link: { label: "Put on shelf", href: `${base}/receiving/putaway` },
    },
    {
      icon: Clock,
      tone: "bg-warning-soft text-warning",
      value: shelves.filter((shelf) => shelf.state === "EXPIRING").length,
      text: "shelves expire soon",
      link: { label: "See batches", href: `${base}/batches` },
    },
    {
      icon: ShieldAlert,
      tone: "bg-luxe-soft text-luxe",
      value: special("QUARANTINE"),
      text: "damaged pieces in Q-01",
      link: { label: "Decide", href: `${base}/returns` },
    },
    {
      icon: Rows3,
      tone: "bg-surface-strong text-ink",
      value: shelves.filter((shelf) => shelf.state === "EMPTY").length,
      text: "shelves are empty",
      link: { label: "See the map", href: `${base}/warehouses/${map.warehouse.id}/map` },
    },
  ];

  return (
    <Panel aria-labelledby="needs-heading" className="flex flex-col gap-4 p-5 sm:p-7">
      <h2 id="needs-heading" className="text-title-md">
        What needs you in {map.warehouse.name}
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {cards.map((card) => (
          <li key={card.text}>
            <NeedCard card={card} />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

type TNeed = {
  icon: LucideIcon;
  tone: string;
  value: number;
  text: string;
  link?: { label: string; href: string };
};

function NeedCard(props: { card: TNeed }) {
  const { icon: Icon, tone, value, text, link } = props.card;

  return (
    <div className="flex h-full flex-col gap-3 rounded-md border border-hairline p-4 sm:p-5">
      <span className={cn("flex size-11 items-center justify-center rounded-sm", tone)}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <p className="flex flex-col">
        <span className="text-display-xl tabular-nums">{formatCount(value)}</span>
        <span className="text-body-sm text-muted">{text}</span>
      </p>
      {link ? (
        <Link
          href={link.href}
          className="mt-auto flex w-fit items-center gap-1.5 rounded-xs text-caption font-semibold underline-offset-4 hover:underline"
        >
          {link.label}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
