"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

// Only routes and sections that exist. "/features", "/solutions" and "/contact" join when built.
const links = [
  { label: "Features", href: "/#features" },
  { label: "Solutions", href: "/solutions" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-canvas/15 bg-ink text-canvas">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <Link href="/" aria-label="StockFlow home" className="rounded-sm">
          <Logo tone="dark" />
        </Link>

        <ul className="hidden items-center gap-8 text-body-sm md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="rounded-sm text-hairline transition-colors hover:text-canvas"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="tertiary" size="sm" className="text-canvas">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/register-company">Start free trial</Link>
          </Button>
        </div>

        <Button
          variant="icon"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-canvas/15 px-4 pb-5 md:hidden">
          <ul className="flex flex-col py-2">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={close}
                  className="block py-3 text-body-md text-hairline hover:text-canvas"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <Button asChild variant="secondary">
              <Link href="/login" onClick={close}>
                Sign in
              </Link>
            </Button>
            <Button asChild>
              <Link href="/register-company" onClick={close}>
                Start free trial
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
