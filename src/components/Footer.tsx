import { Mail, Phone } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { HelpChat } from "./HelpChat";
import { Logo } from "./Logo";
import { footerColumns, footerRows } from "./site-menu";

const devices = ["Phone browsers", "Tablets", "Desktop browsers"];
const legal = ["Security", "Terms of service", "Privacy policy", "Cookie policy"];

export function Footer() {
  return (
    <footer className="bg-site-night text-border-strong">
      <div className="mx-auto flex max-w-310 flex-col gap-14 px-4 pt-20 pb-10 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[3fr_1fr]">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-6">
              <FooterHeading>Help and resources</FooterHeading>
              <div className="grid gap-7 sm:grid-cols-3">
                {footerColumns.map((column) => (
                  <div key={column.title} className="flex flex-col gap-3.5">
                    <p className="font-bold text-canvas">{column.title}</p>
                    {column.links.map((link) => (
                      <FooterItem key={link.label} {...link} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            {footerRows.map((row) => (
              <div key={row.title} className="flex flex-col gap-5">
                <FooterHeading>{row.title}</FooterHeading>
                <div className="grid gap-x-7 gap-y-3.5 sm:grid-cols-3">
                  {row.links.map((link) => (
                    <FooterItem key={link.label} {...link} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <FooterHeading>Works on</FooterHeading>
              <ul className="flex flex-wrap gap-2.5">
                {devices.map((device) => (
                  <li
                    key={device}
                    className="rounded-sm border border-body px-3.5 py-3 text-caption text-canvas"
                  >
                    {device}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-5">
              <FooterHeading>Contact us</FooterHeading>
              <p className="flex items-center gap-3.5 text-body-sm">
                <Phone className="size-5" aria-hidden="true" />
                <span>
                  Sat to Thu, 9:00 to 18:00
                  <span className="block text-canvas">01700-555-000</span>
                </span>
              </p>
              <p className="flex items-center gap-3.5 text-body-sm">
                <Mail className="size-5" aria-hidden="true" />
                <span>
                  Mail us
                  <span className="block text-canvas">support@stockflow.example</span>
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 border-t border-ink pt-8 text-center text-body-sm text-muted-soft">
          <Logo tone="dark" />
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <li>
              <Link href="/contact" className="hover:text-canvas">
                Contact
              </Link>
            </li>
            {legal.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
          <p>© 2026 StockFlow · Made in Dhaka</p>
        </div>
      </div>
      <HelpChat />
    </footer>
  );
}

function FooterHeading(props: { children: string }) {
  const { children } = props;
  return (
    <h2 className="border-b border-ink pb-3 text-caption-sm font-bold tracking-widest text-muted-soft uppercase">
      {children}
    </h2>
  );
}

function FooterItem(props: { label: string; href?: string }) {
  const { label, href } = props;
  return href ? (
    <Link href={href} className="text-body-sm hover:text-canvas">
      {label}
    </Link>
  ) : (
    <span className="text-body-sm">{label}</span>
  );
}
