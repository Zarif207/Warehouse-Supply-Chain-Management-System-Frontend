import { Link } from "@/components/navigation/Link";
import { Logo } from "./Logo";

// Only routes and sections that exist. The design's Solutions, Learn hub, free tools and legal
// links join when those pages are built.
const columns = [
  {
    title: "Explore StockFlow",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Solutions", href: "/solutions" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Rules and approvals", href: "/#rules" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Compare plans", href: "/pricing#compare" },
      { label: "Start free trial", href: "/register-company" },
      { label: "Sign in", href: "/login" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-hairline">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo tone="dark" />
          <p className="max-w-sm text-body-sm text-border-strong">
            Purchase orders, receiving, shelves, picking, transfers and delivery in one system.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
            <h2 className="text-title-sm text-canvas">{column.title}</h2>
            <ul className="flex flex-col gap-2 text-body-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="rounded-sm hover:text-canvas hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="border-t border-canvas/15 px-4 py-6 text-center text-body-sm text-border-strong">
        © 2026 StockFlow · Made in Dhaka
      </p>
    </footer>
  );
}
