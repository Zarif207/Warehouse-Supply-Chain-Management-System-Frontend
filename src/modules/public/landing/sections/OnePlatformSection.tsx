import { cn } from "@/lib/cn";
import { LineIcon } from "@/modules/public/ui/LineIcon";
import { Highlight, SectionHeading } from "@/modules/public/ui/SectionHeading";
import { TextLink } from "@/modules/public/ui/TextLink";

type TFeatureTile = {
  label: string;
  iconPath: string;
};

// Two rows on wide screens: buying and stock, then selling.
const TILES: TFeatureTile[] = [
  { label: "Purchase orders", iconPath: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" },
  {
    label: "Supplier portal",
    iconPath: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  },
  { label: "Receiving", iconPath: "M3 7h11v9H3zM14 10h4l3 3v3h-7" },
  { label: "Quality check", iconPath: "M5 3h14v18H5zM5 9h14M5 15h14M11 3v18" },
  { label: "Batches and expiry", iconPath: "M4 5h16v15H4zM4 10h16M9 3v4M15 3v4" },
  { label: "Recall emails", iconPath: "M3 6h18v12H3zM3 6l9 7 9-7" },
  { label: "Warehouse map", iconPath: "M4 20V10M10 20V4M16 20v-7M21 20H3" },
  { label: "Transfers", iconPath: "M3 7h11v9H3zM14 10h4l3 3v3h-7" },
  { label: "Sales orders", iconPath: "M5 6h16l-2 8H7L5 3H2" },
  { label: "Reservation", iconPath: "M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" },
  { label: "Pick lists", iconPath: "M6 9V3h12v6M6 17H4v-7h16v7h-2M8 14h8v7H8z" },
  {
    label: "Delivery code",
    iconPath: "M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2",
  },
  { label: "Shop dues", iconPath: "M3 7h18v10H3zM3 11h18" },
  { label: "Returns", iconPath: "M7 18a5 5 0 010-10 6 6 0 0111 2 4 4 0 010 8z" },
  {
    label: "Phone scanning",
    iconPath: "M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 8v8M10 8v8M13 8v8M17 8v8",
  },
  { label: "AI assistant", iconPath: "M4 5h16v11H8l-4 4z" },
];

export function OnePlatformSection() {
  return (
    <section className="bg-canvas py-20 lg:py-24">
      <div className="mx-auto flex max-w-page flex-col gap-12 px-5 sm:px-8">
        <SectionHeading
          isCentered
          eyebrow="One platform"
          title={
            <>
              Every step of the flow, <Highlight>in one place</Highlight>
            </>
          }
        />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
          {TILES.map((tile, index) => (
            <li
              key={tile.label}
              className="flex min-h-32 flex-col items-center justify-center gap-2.5 rounded-md bg-canvas p-2 text-center text-sm font-semibold text-body shadow-float"
            >
              <span
                className={cn(
                  "flex size-13 items-center justify-center rounded-md text-canvas",
                  index % 2 === 0 ? "bg-ink" : "bg-primary",
                )}
              >
                <LineIcon path={tile.iconPath} className="size-6.5" />
              </span>
              {tile.label}
            </li>
          ))}
        </ul>
        <TextLink href="/features" className="self-center text-lg">
          See every feature
        </TextLink>
      </div>
    </section>
  );
}
