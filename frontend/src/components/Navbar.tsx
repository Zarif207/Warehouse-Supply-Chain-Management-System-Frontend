"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";

const links = [
  { label: "Inventory", href: "#" },
  { label: "Warehouses", href: "#" },
  { label: "Suppliers", href: "#" },
  { label: "Orders", href: "#" },
  { label: "Pricing", href: "#" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-navy/10 bg-concrete">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="StockFlow home" className="rounded-sm">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-7 text-[15px] text-steel md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="rounded-sm transition-colors hover:text-navy">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 md:flex">
          <a href="#" className="rounded-sm text-[15px] font-medium hover:underline">
            Sign in
          </a>
          <a
            href="#"
            className="rounded-md bg-navy px-4 py-2 text-[15px] font-semibold text-white hover:bg-navy/90"
          >
            Start free trial
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 rounded-md p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-navy/10 px-4 pb-5 md:hidden">
          <ul className="flex flex-col py-2">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="block py-3 text-base text-steel hover:text-navy">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <a href="#" className="rounded-md border border-navy/20 py-2.5 text-center font-medium">
              Sign in
            </a>
            <a href="#" className="rounded-md bg-navy py-2.5 text-center font-semibold text-white">
              Start free trial
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
