"use client";

import {
  Boxes,
  ChevronDown,
  ClipboardList,
  Download,
  LayoutDashboard,
  PackageCheck,
  ShoppingCart,
  Store,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { Breadcrumbs } from "../kit/Breadcrumbs";
import { PageHeading } from "../kit/Headings";
import { navItemStyles } from "../kit/nav-styles";
import { Status } from "../kit/Status";
import { SegmentedControl, Tabs, TabsContent, TabsList, TabsTrigger } from "../kit/Tabs";
import { Example, Specimen } from "../lab/Specimen";

export function NavigationHomeLayout() {
  return (
    <>
      <PageHeading title="Navigation" />
      <SidebarSpecimen />
      <HeaderSpecimen />
      <TabsSpecimen />
    </>
  );
}

type TNavItem = { label: string; icon: LucideIcon; children?: string[]; count?: number };

const navItems: TNavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  {
    label: "Buying",
    icon: ClipboardList,
    children: ["Purchase orders", "Reorder planner", "Suppliers"],
  },
  { label: "Receiving", icon: PackageCheck, count: 3 },
  { label: "Selling", icon: ShoppingCart, children: ["Sales orders", "Invoices", "Returns"] },
  { label: "Deliveries", icon: Truck },
  { label: "Stock", icon: Boxes, children: ["Products", "Batches", "Transfers"] },
  { label: "Shops and dues", icon: Store },
];

function SidebarSpecimen() {
  const [current, setCurrent] = useState("Purchase orders");
  const [openGroups, setOpenGroups] = useState(["Buying"]);
  const toggle = (label: string) =>
    setOpenGroups((groups) =>
      groups.includes(label) ? groups.filter((item) => item !== label) : [...groups, label],
    );

  return (
    <Specimen
      ids={["N1"]}
      title="Sidebar"
      rule="You are in one place, so one row is marked. A closed group that holds your page is bold, and a number shows only when work is waiting."
    >
      <div className="flex min-h-120 flex-col overflow-hidden rounded-md border border-hairline-soft sm:flex-row">
        <nav
          aria-label="Example workspace"
          className="flex shrink-0 flex-col gap-1 border-b border-hairline-soft p-3 sm:w-60 sm:border-r sm:border-b-0"
        >
          {navItems.map((item) => (
            <NavRow
              key={item.label}
              item={item}
              current={current}
              isOpen={openGroups.includes(item.label)}
              onToggle={() => toggle(item.label)}
              onSelect={setCurrent}
            />
          ))}
        </nav>
        <div className="flex flex-1 flex-col gap-1 bg-surface-soft p-6">
          <p className="text-display-xl" aria-live="polite">
            {current}
          </p>
        </div>
      </div>
    </Specimen>
  );
}

type TNavRowProps = {
  item: TNavItem;
  current: string;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (label: string) => void;
};

function NavRow(props: TNavRowProps) {
  const { item, current, isOpen, onToggle, onSelect } = props;
  const { label, icon: Icon, children, count } = item;

  if (!children) {
    return (
      <button
        type="button"
        aria-current={label === current ? "page" : undefined}
        className={navItemStyles(label === current)}
        onClick={() => onSelect(label)}
      >
        <Icon aria-hidden="true" />
        {label}
        <ShowIf condition={count !== undefined}>
          <span className="ml-auto text-caption text-ink tabular-nums">{count}</span>
        </ShowIf>
      </button>
    );
  }

  const holdsCurrent = children.includes(current);
  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        aria-expanded={isOpen}
        className={cn(navItemStyles(false), holdsCurrent && "font-semibold text-ink")}
        onClick={onToggle}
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
        <ul className="flex flex-col gap-1">
          {children.map((child) => (
            <li key={child}>
              <button
                type="button"
                aria-current={child === current ? "page" : undefined}
                className={cn(navItemStyles(child === current), "pl-11")}
                onClick={() => onSelect(child)}
              >
                {child}
              </button>
            </li>
          ))}
        </ul>
      </ShowIf>
    </div>
  );
}

function HeaderSpecimen() {
  return (
    <Specimen
      ids={["N2"]}
      title="Page header"
      rule="The path to the parent, the title, then the state of this record. Main action on the right, below the title on a phone. A description only when it says something new."
    >
      <div className="flex flex-col gap-10 rounded-md bg-surface-soft p-5 sm:p-6">
        <PageHeading
          title="Purchase orders"
          actions={
            <>
              <BaseButton variant="soft">
                <Download aria-hidden="true" />
                Export
              </BaseButton>
              <BaseButton>New order</BaseButton>
            </>
          }
        />
        <div className="border-t border-hairline pt-8">
          <PageHeading
            above={
              <Breadcrumbs
                items={[
                  { label: "Purchase orders", href: "#orders" },
                  { label: "Meghna Beverages", href: "#orders" },
                ]}
              />
            }
            title="PO-2041"
            below={
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-body-md">
                <Status tone="progress">Accepted</Status>
                <span className="text-muted">Arrives 28 December</span>
                <span className="text-muted">BDT 48,600</span>
              </div>
            }
            actions={
              <>
                <BaseButton variant="ghost">Close order</BaseButton>
                <BaseButton>Receive goods</BaseButton>
              </>
            }
          />
        </div>
      </div>
    </Specimen>
  );
}

const tabs = [
  { value: "goods", label: "Goods", count: 4, text: "What was ordered, and what has arrived." },
  { value: "deliveries", label: "Deliveries", count: 1, text: "Each time goods came in." },
  { value: "bills", label: "Bills and payments", text: "What you owe for this order." },
  { value: "history", label: "History", text: "Who changed what, and when." },
];

function TabsSpecimen() {
  const [view, setView] = useState<"day" | "week" | "month">("week");
  return (
    <Specimen
      ids={["N3"]}
      title="Tabs and switches"
      rule="Tabs open another part of the same record. A switch shows the same data another way. Both work with the arrow keys."
    >
      <Tabs defaultValue="goods" className="flex flex-col gap-5">
        <TabsList aria-label="Order parts">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} count={tab.count}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="text-body-md">
            {tab.text}
          </TabsContent>
        ))}
      </Tabs>
      <Example title="Sales by">
        <SegmentedControl
          label="Sales by"
          value={view}
          onChange={setView}
          options={[
            { value: "day", label: "Day" },
            { value: "week", label: "Week" },
            { value: "month", label: "Month" },
          ]}
        />
      </Example>
    </Specimen>
  );
}
