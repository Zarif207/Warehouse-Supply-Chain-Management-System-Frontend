// src/modules/public/solutions/solutions.demo.ts

import { TSolutionsDetail } from "@/modules/public/solutions/sections/SolutionsDetailsSection";
import type { TSolutionTab } from "@/modules/public/solutions/sections/SolutionsHeroSection";
import type { TSolutionsSizeCard } from "@/modules/public/solutions/sections/SolutionsSizeSection";

export const demoSolutionTabs: TSolutionTab[] = [
  {
    id: "fmcg",
    label: "FMCG distributors",
    caption: "Chiller · juice and dairy batches by expiry",
    coldRoomLabel: "COLD ROOM · 2-8 °C",
    statusLabel: "+ 4.2 °C · in range",
  },
  {
    id: "food-drink",
    label: "Food and drink wholesale",
    caption: "Dry store · cartons picked by earliest expiry",
    coldRoomLabel: "DRY STORE · 15-25 °C",
    statusLabel: "+ 21 °C · in range",
  },
  {
    id: "ecommerce",
    label: "E-commerce sellers",
    caption: "Fulfilment · orders packed and dispatched same day",
    coldRoomLabel: "PACK BAY · 12 ORDERS",
    statusLabel: "3 waiting to ship",
  },
  {
    id: "household",
    label: "Household goods",
    caption: "Main floor · bulk racks counted shelf by shelf",
    coldRoomLabel: "MAIN FLOOR · RACK A",
    statusLabel: "Count due today",
  },
];

export const demoFmcgSolution: TSolutionsDetail = {
  id: "fmcg",
  label: "FMCG distributors",
  title: "Fast-moving goods, short shelf life, thin margins.",
  intro:
    "Juice, oil, rice and milk powder move fast and expire faster. Every crushed carton and every expired batch comes straight off the margin.",
  problems: [
    "Old batches found on the shelf after they expire",
    "Delivery vans leave with the wrong quantities",
    "Supplier shortfalls noticed only at month end",
  ],
  setup: [
    {
      title: "First expiry ships first",
      description: "The batch closest to expiry always goes on the pick list.",
    },
    {
      title: "Checks at the dock",
      description: "Good, damaged and missing are counted before anything is shelved.",
    },
    {
      title: "Pick lists in shelf order",
      description: "Staff scan the shelf and the product, so wrong batches are caught.",
    },
    {
      title: "Reorder planner",
      description: "Suggests a draft purchase order; a person always decides.",
    },
  ],
};

export const demoSolutionsSizeCards: TSolutionsSizeCard[] = [
  {
    id: "one-warehouse",
    title: "One warehouse",
    description:
      "Replace the spreadsheet. Shelves, batches and a record of every change, with a 30-day free trial.",
    linkLabel: "Starter · ৳500 a month",
    href: "/pricing",
    houses: 1,
  },
  {
    id: "two-to-five-sites",
    title: "Two to five sites",
    description:
      "Transfers between warehouses, manager approval limits and suggestions to move stock before you buy more.",
    linkLabel: "Business · ৳1,500 a month",
    href: "/pricing",
    houses: 2,
    highlighted: true,
  },
  {
    id: "just-looking",
    title: "Just looking",
    description:
      "Sign in to the demo company as an owner, manager, staff member or supplier. No sign-up needed.",
    linkLabel: "Try the demo",
    href: "/login",
    houses: 3,
  },
];

export const demoSolutionsCta = {
  title: "Don't see your business? We'll map your warehouse with you.",
  ctaLabel: "Book a demo",
  ctaHref: "/login",
};
