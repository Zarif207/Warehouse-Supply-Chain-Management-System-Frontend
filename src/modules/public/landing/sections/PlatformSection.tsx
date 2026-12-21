import {
  CalendarDays,
  ClipboardCheck,
  CornerUpLeft,
  Globe,
  KeyRound,
  Mail,
  Map,
  MessageSquare,
  Printer,
  ReceiptText,
  ScanBarcode,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { Heading } from "@/modules/shared/site/Heading";

const rows: [string, LucideIcon][][] = [
  [
    ["Purchase orders", ReceiptText],
    ["Supplier portal", Globe],
    ["Receiving", Truck],
    ["Quality check", ClipboardCheck],
    ["Batches and expiry", CalendarDays],
    ["Recall emails", Mail],
    ["Warehouse map", Map],
    ["Transfers", Truck],
  ],
  [
    ["Sales orders", ShoppingCart],
    ["Reservation", ShieldCheck],
    ["Pick lists", Printer],
    ["Delivery code", KeyRound],
    ["Shop dues", Wallet],
    ["Returns", CornerUpLeft],
    ["Phone scanning", ScanBarcode],
    ["AI assistant", MessageSquare],
  ],
];

export function PlatformSection() {
  return (
    <section aria-labelledby="platform-heading" className="py-24">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <Heading id="platform-heading" eyebrow="One platform" align="center">
          Every step of the flow, <span className="site-mark">in one place</span>
        </Heading>
      </div>
      <div className="site-fade-x mt-12 flex flex-col gap-5 overflow-clip">
        {rows.map((row, rowIndex) => (
          <div
            key={row[0][0]}
            className={cn("flex w-max", rowIndex ? "animate-marquee-back" : "animate-marquee")}
          >
            {/* The second copy makes the loop seamless. */}
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex gap-5 pr-5">
                {row.map(([name, Icon], index) => (
                  <li
                    key={name}
                    className="flex w-40 flex-col items-center gap-3 rounded-md border border-hairline-soft p-5 text-center"
                  >
                    <span
                      className={cn(
                        "flex size-13 items-center justify-center rounded-md text-canvas",
                        (index + rowIndex) % 2 ? "bg-site" : "bg-ink",
                      )}
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="text-caption font-semibold">{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-10 text-center">
        <Link href="/features" className="font-semibold text-site-strong">
          See every feature →
        </Link>
      </p>
    </section>
  );
}
