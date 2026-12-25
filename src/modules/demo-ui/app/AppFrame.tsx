"use client";

import {
  Bell,
  Boxes,
  Building2,
  ChevronDown,
  Moon,
  Sun,
  ClipboardList,
  LayoutDashboard,
  Images,
  ListTodo,
  MousePointerClick,
  Search,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Logo } from "@/components/Logo";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import { navItemStyles } from "../kit/nav-styles";
import { Initials } from "../kit/Rows";

type TPage = { label: string; href?: string; count?: number };
type TNavItem = TPage & { icon: LucideIcon; pages?: TPage[] };

const navItems: TNavItem[] = [
  { label: "Choose screens", icon: Images, href: "#choose" },
  { label: "Dashboard", icon: LayoutDashboard, href: "#dashboard" },
  { label: "My tasks", icon: ListTodo, count: 3 },
  {
    label: "Buying",
    icon: ClipboardList,
    pages: [
      { label: "Purchase orders", href: "#orders" },
      { label: "Receiving" },
      { label: "Suppliers" },
    ],
  },
  {
    label: "Selling",
    icon: ShoppingCart,
    pages: [{ label: "Sales orders" }, { label: "Invoices" }],
  },
  { label: "Stock", icon: Boxes, pages: [{ label: "Products" }, { label: "Batches" }] },
  {
    label: "Company",
    icon: Building2,
    pages: [
      { label: "Team", href: "#team" },
      { label: "Your companies", href: "#companies" },
      { label: "Opening stock", href: "#opening-stock" },
    ],
  },
  { label: "Buttons and inputs", icon: MousePointerClick, href: "#parts" },
];

// Screens without a row of their own keep their list marked.
const parents: Record<string, string> = {
  "#order": "#orders",
  "#invitation": "#team",
};

// The screen in view, so the sidebar follows while you scroll.
function useCurrentScreen() {
  const [current, setCurrent] = useState("#choose");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setCurrent(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const screen of document.querySelectorAll("[data-screen]")) observer.observe(screen);
    return () => observer.disconnect();
  }, []);
  return parents[current] ?? current;
}

// The workspace around every demo page: sidebar, search, warehouse and alerts.
export function AppFrame(props: { children: ReactNode }) {
  const current = useCurrentScreen();
  const [isDark, setIsDark] = useState(false);
  return (
    <div
      data-ui-lab={isDark ? "dark" : "light"}
      className="flex flex-1 flex-col bg-surface-soft text-ink lg:flex-row"
    >
      <aside className="flex shrink-0 flex-col gap-4 border-b border-hairline-soft bg-canvas p-4 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:gap-6 lg:overflow-y-auto lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between lg:px-3">
          <Logo />
        </div>
        <nav
          aria-label="Workspace"
          className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible"
        >
          {navItems.map((item) => (
            <NavGroup key={item.label} item={item} current={current} />
          ))}
        </nav>
        <div className="mt-auto hidden items-center gap-3 px-3 lg:flex">
          <Initials name="Shakil" />
          <div className="flex min-w-0 flex-col">
            <span className="text-title-sm">Shakil</span>
            <span className="text-body-sm text-muted">Owner, City Traders</span>
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="z-10 flex items-center gap-3 border-b border-hairline-soft bg-canvas px-4 py-3 sm:px-8 lg:sticky lg:top-0">
          <div className="relative min-w-0 flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Search"
              placeholder="Orders, products, shops"
              className="pl-12"
            />
          </div>
          <div className="ml-auto hidden w-48 sm:block">
            <Select aria-label="Warehouse" defaultValue="all">
              <option value="all">All warehouses</option>
              <option value="dhk">Dhaka</option>
              <option value="ctg">Chattogram</option>
            </Select>
          </div>
          <BaseButton
            variant="ghost"
            size="icon"
            aria-label={isDark ? "Use the light theme" : "Use the dark theme"}
            onClick={() => setIsDark(!isDark)}
          >
            {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </BaseButton>
          <BaseButton
            variant="ghost"
            size="icon"
            aria-label="Alerts"
            onClick={() => toast.info("2 products are low in Dhaka")}
          >
            <Bell aria-hidden="true" />
          </BaseButton>
        </div>
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-16">{props.children}</div>
        </main>
      </div>
    </div>
  );
}

function NavGroup(props: { item: TNavItem; current: string }) {
  const { item, current } = props;
  const { label, icon: Icon, pages } = item;
  const holdsCurrent = pages?.some((page) => page.href === current) ?? false;
  const [isOpen, setIsOpen] = useState(true);
  if (!pages) return <NavLink page={item} current={current} icon={<Icon aria-hidden="true" />} />;
  return (
    <div className="flex shrink-0 gap-1 lg:flex-col">
      <button
        type="button"
        aria-expanded={isOpen}
        className={cn(navItemStyles(false), holdsCurrent && "font-semibold text-ink")}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Icon aria-hidden="true" />
        {label}
        <ChevronDown
          className={cn(
            "ml-auto transition-transform motion-reduce:transition-none",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
      <ShowIf condition={isOpen}>
        {pages.map((page) => (
          <NavLink key={page.label} page={page} current={current} className="lg:pl-11" />
        ))}
      </ShowIf>
    </div>
  );
}

type TNavLinkProps = { page: TPage; current: string; icon?: ReactNode; className?: string };

function NavLink(props: TNavLinkProps) {
  const { page, current, icon, className } = props;
  const isActive = page.href === current;
  const content = (
    <>
      {icon}
      {page.label}
      <ShowIf condition={page.count !== undefined}>
        <span className="ml-auto text-caption text-ink tabular-nums">{page.count}</span>
      </ShowIf>
    </>
  );
  if (!page.href) {
    return (
      <button
        type="button"
        className={cn(navItemStyles(false), className)}
        onClick={() => toast.info(`${page.label} is not in this demo yet`)}
      >
        {content}
      </button>
    );
  }
  return (
    <a
      href={page.href}
      aria-current={isActive ? "location" : undefined}
      className={cn(navItemStyles(isActive), className)}
    >
      {content}
    </a>
  );
}
