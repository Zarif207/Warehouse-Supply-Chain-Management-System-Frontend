"use client";

import { ArrowRight, ChevronDown, Globe, Menu, Phone, Search, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState, type KeyboardEvent } from "react";
import { Link } from "@/components/navigation/Link";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { appLinks, featuresMenu, resourcesMenu, solutionsMenu, type TMenu } from "./site-menu";

const menus = [featuresMenu, solutionsMenu, resourcesMenu];
const plainLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "Demo login", href: "/login" },
];
const languages = [
  "English",
  "Deutsch",
  "Nederlands",
  "Français",
  "Español (Latinoamérica)",
  "Português (Brasil)",
  "Tiếng Việt",
  "ภาษาไทย",
  "Bahasa Indonesia",
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const menu = menus.find((entry) => entry.label === open);
  const close = () => setOpen(null);
  const toggle = (name: string) => setOpen((value) => (value === name ? null : name));

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape" || !open) return;
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus();
    close();
  };

  return (
    <header
      className="relative z-40 bg-canvas text-ink"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        // Close when focus or a click moves outside the header.
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <TopBar langOpen={open === "language"} onToggleLang={() => toggle("language")} />

      <div className="border-b border-hairline-soft">
        <div className="mx-auto flex min-h-19 max-w-310 items-center gap-5 px-4 sm:px-8">
          <Link href="/" aria-label="StockFlow home" className="flex items-center gap-2">
            <Logo />
            <span className="rounded-full border border-site-tint bg-surface-soft px-2.5 py-0.5 text-micro text-site-strong">
              Inventory
            </span>
          </Link>

          <nav aria-label="Website" className="hidden flex-1 justify-center gap-1 lg:flex">
            {menus.slice(0, 2).map((entry) => (
              <MenuButton key={entry.label} label={entry.label} open={open} onToggle={toggle} />
            ))}
            {plainLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="flex min-h-19 items-center px-3 text-body-md font-semibold aria-[current=page]:text-site"
              >
                {link.label}
              </Link>
            ))}
            <MenuButton label={resourcesMenu.label} open={open} onToggle={toggle} />
          </nav>

          <div className="ml-auto hidden items-center gap-2 lg:flex">
            <Link href="/login" className="px-3.5 py-3 text-body-md font-semibold">
              Sign in
            </Link>
            <TrialLink />
          </div>

          <button
            type="button"
            className="ml-auto flex size-11 items-center justify-center rounded-full bg-surface-strong lg:hidden"
            aria-expanded={open === "mobile"}
            aria-label={open === "mobile" ? "Close menu" : "Open menu"}
            onClick={() => toggle("mobile")}
          >
            {open === "mobile" ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menu && <MegaPanel menu={menu} onNavigate={close} />}

      {open === "mobile" && (
        <div className="flex flex-col gap-4 border-b border-hairline px-4 py-4 lg:hidden">
          {[
            { label: "Features", href: "/features" },
            ...plainLinks,
            { label: "Book a demo", href: "/contact" },
          ].map((link) => (
            <Link key={link.label} href={link.href} onClick={close} className="py-1 font-semibold">
              {link.label}
            </Link>
          ))}
          <TrialLink />
        </div>
      )}
    </header>
  );
}

type TTopBarProps = {
  langOpen: boolean;
  onToggleLang: () => void;
};

// Search and language are visual only: the app is English only.
function TopBar(props: TTopBarProps) {
  const { langOpen, onToggleLang } = props;

  return (
    <div className="hidden border-b border-hairline-soft bg-surface-soft text-caption-sm text-body md:block">
      <div className="mx-auto flex min-h-11 max-w-310 items-center gap-3 px-8">
        <span className="font-semibold text-muted">Features</span>
        <nav aria-label="StockFlow apps" className="hidden gap-0.5 whitespace-nowrap lg:flex">
          {appLinks.map((link, index) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "flex min-h-7.5 items-center gap-1.5 rounded-full px-3",
                index === 0 && "bg-canvas font-semibold text-ink shadow-float",
              )}
            >
              {index === 0 && <span className="size-1.5 rounded-full bg-site" aria-hidden="true" />}
              {link.label}
            </Link>
          ))}
        </nav>
        <label className="ml-auto flex h-8 items-center gap-2 rounded-full px-2 focus-within:bg-canvas focus-within:ring-2 focus-within:ring-ink">
          <Search className="size-4" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search StockFlow"
            placeholder="Search"
            className="w-16 bg-transparent outline-none transition-all focus:w-48"
          />
        </label>
        <div className="relative">
          <button
            type="button"
            data-menu="language"
            aria-expanded={langOpen}
            onClick={onToggleLang}
            className="flex min-h-9 items-center gap-1.5 rounded-full px-2 font-medium"
          >
            <Globe className="size-4" aria-hidden="true" />
            English
            <ChevronDown className="size-3" aria-hidden="true" />
          </button>
          {langOpen && (
            <div className="absolute top-11 right-0 z-50 w-120 rounded-md border border-hairline-soft bg-canvas p-4 shadow-float">
              <p className="border-b border-hairline-soft pb-3 font-bold text-ink">
                Choose your language
              </p>
              <ul className="grid grid-cols-2 gap-x-4 pt-2">
                {languages.map((language) => (
                  <li key={language} className="px-3 py-2.5 text-body-md text-ink">
                    {language}
                    {language !== "English" && (
                      <span className="ml-2 text-micro text-muted">Soon</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <Link
          href="/contact"
          className="flex min-h-9 items-center gap-1.5 px-1.5 whitespace-nowrap"
        >
          <Phone className="size-4 text-site" aria-hidden="true" />
          Talk to sales
        </Link>
      </div>
    </div>
  );
}

type TMenuButtonProps = {
  label: string;
  open: string | null;
  onToggle: (label: string) => void;
};

function MenuButton(props: TMenuButtonProps) {
  const { label, open, onToggle } = props;
  const expanded = open === label;

  return (
    <button
      type="button"
      data-menu={label}
      aria-expanded={expanded}
      // Safari does not focus a clicked button, which would leave the outside-click close unarmed.
      onClick={(event) => {
        event.currentTarget.focus();
        onToggle(label);
      }}
      className={cn(
        "flex min-h-19 items-center gap-1.5 px-3 text-body-md font-semibold",
        expanded && "text-site",
      )}
    >
      {label}
      <ChevronDown
        className={cn("size-3 transition-transform", expanded && "rotate-180")}
        aria-hidden="true"
      />
    </button>
  );
}

type TMegaPanelProps = {
  menu: TMenu;
  onNavigate: () => void;
};

function MegaPanel(props: TMegaPanelProps) {
  const { menu, onNavigate } = props;

  return (
    <div className="absolute inset-x-0 top-full animate-rise border-t border-hairline bg-canvas shadow-float">
      <div className="mx-auto flex max-w-310 gap-7 px-8 py-7">
        <div className="grid flex-1 auto-cols-fr grid-flow-col gap-5">
          {menu.columns.map((column) => (
            <div key={column.head} className="flex flex-col gap-1">
              <p className="px-2.5 pb-2 text-caption-sm font-semibold text-muted">{column.head}</p>
              {column.items.map((entry) => {
                const content = (
                  <>
                    <span className="block text-caption font-semibold">{entry.title}</span>
                    <span className="block text-caption-sm text-muted">{entry.text}</span>
                  </>
                );
                return entry.href ? (
                  <Link
                    key={entry.title}
                    href={entry.href}
                    onClick={onNavigate}
                    className="rounded-sm p-2.5 hover:bg-surface-soft"
                  >
                    {content}
                  </Link>
                ) : (
                  <span key={entry.title} className="p-2.5">
                    {content}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div className="flex w-64 flex-col gap-3 rounded-md bg-ink p-5 text-site-tint">
          <span className="text-micro text-site-amber">Live every Tuesday</span>
          <span className="text-title-md font-bold text-canvas">{menu.promo.title}</span>
          <span className="text-body-sm text-border-strong">{menu.promo.text}</span>
          <Link
            href="/contact"
            onClick={onNavigate}
            className="mt-auto w-fit rounded-sm bg-site-amber px-4 py-2.5 text-caption font-semibold text-ink"
          >
            {menu.promo.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}

function TrialLink() {
  return (
    <Link
      href="/register-company"
      className="flex min-h-11.5 w-fit items-center gap-3 rounded-full bg-ink py-1 pr-2 pl-5 text-body-sm font-semibold whitespace-nowrap text-canvas"
    >
      Start free trial
      <span className="flex size-8 items-center justify-center rounded-full bg-site">
        <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </Link>
  );
}
