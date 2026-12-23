export type TMegaMenuItem = {
  label: string;
  description: string;
  href: string;
  iconPath: string;
};

export type TMegaMenu = {
  columns: { heading: string; items: TMegaMenuItem[] }[];
  promo: { title: string; text: string; action: string; href: string };
};

export type TNavEntry =
  { kind: "menu"; label: string; menu: TMegaMenu } | { kind: "link"; label: string; href: string };

const FEATURES_MENU: TMegaMenu = {
  columns: [
    {
      heading: "Stock",
      items: [
        {
          label: "Products and cartons",
          description: "Codes, barcodes, pieces per carton",
          href: "/features",
          iconPath: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
        },
        {
          label: "Warehouse map",
          description: "Zones, racks and shelves in colour",
          href: "/features",
          iconPath: "M3 21V9l9-5 9 5v12M7 21v-7h10v7M7 17h10",
        },
        {
          label: "Batches, expiry and recall",
          description: "First expiry ships first",
          href: "/features",
          iconPath: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
        },
        {
          label: "Barcode scanning",
          description: "Any phone camera, works offline",
          href: "/features",
          iconPath: "M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 8v8M10 8v8M13 8v8M17 8v8",
        },
      ],
    },
    {
      heading: "Buying",
      items: [
        {
          label: "Purchase orders",
          description: "Owner approval, manager limits",
          href: "/features",
          iconPath: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
        },
        {
          label: "Receiving and quality",
          description: "Good, damaged and missing",
          href: "/features",
          iconPath: "M3 13h4l2 3h6l2-3h4M5 13l2-8h10l2 8v7H5z",
        },
        {
          label: "Supplier portal",
          description: "Suppliers accept and give dates",
          href: "/features",
          iconPath: "M3 21V10l6 3v-3l6 3V5h6v16zM3 21h18",
        },
        {
          label: "Reorder planner",
          description: "Suggests, never orders by itself",
          href: "/features",
          iconPath: "M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4",
        },
      ],
    },
    {
      heading: "Selling",
      items: [
        {
          label: "Sales orders",
          description: "Stock reserved on confirm",
          href: "/features",
          iconPath: "M5 11h14v10H5zM8 11V7a4 4 0 018 0v4",
        },
        {
          label: "Pick, pack and deliver",
          description: "Shelf order, 6-digit delivery code",
          href: "/features",
          iconPath: "M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11",
        },
        {
          label: "Transfers",
          description: "Track stock on the road",
          href: "/features",
          iconPath: "M4 8h14l-3-3M20 16H6l3 3",
        },
        {
          label: "Returns",
          description: "Quarantine first, manager decides",
          href: "/features",
          iconPath: "M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3",
        },
      ],
    },
    {
      heading: "Money and insight",
      items: [
        {
          label: "Shop payments and dues",
          description: "Baki, credit limits, overdue",
          href: "/features",
          iconPath: "M4 20V10M10 20V4M16 20v-7M21 20H3",
        },
        {
          label: "Stock movements",
          description: "Every change, permanent",
          href: "/features",
          iconPath: "M5 4h14v16H5zM9 8h6M9 12h6M9 16h4",
        },
        {
          label: "AI assistant",
          description: "Plain answers, never changes data",
          href: "/features",
          iconPath:
            "M12 3v4M12 17v4M3 12h4M17 12h4M12 8l1.6 2.4L16 12l-2.4 1.6L12 16l-1.6-2.4L8 12l2.4-1.6z",
        },
        {
          label: "Dashboard and alerts",
          description: "Each role sees its own",
          href: "/features",
          iconPath: "M3 21V11l5-3 5 3v10M13 21V8l4-3 4 3v13",
        },
      ],
    },
  ],
  promo: {
    title: "See a delivery go from dock to doorstep in 20 minutes",
    text: "A live walkthrough with your own products, every Tuesday at 4:00 pm.",
    action: "Save a seat",
    href: "/contact",
  },
};

const SOLUTIONS_MENU: TMegaMenu = {
  columns: [
    {
      heading: "By business",
      items: [
        {
          label: "FMCG distributors",
          description: "Fast movers, short shelf life",
          href: "/solutions",
          iconPath: "M12 3l7 7-7 11-7-11z",
        },
        {
          label: "Food and drink wholesale",
          description: "Batch recall in seconds",
          href: "/solutions",
          iconPath: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
        },
        {
          label: "E-commerce sellers",
          description: "Many small orders, no overselling",
          href: "/solutions",
          iconPath: "M5 6h16l-2 8H7L5 3H2",
        },
        {
          label: "Household goods",
          description: "Cartons in, pieces out",
          href: "/solutions",
          iconPath: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
        },
      ],
    },
    {
      heading: "By size",
      items: [
        {
          label: "One warehouse",
          description: "Starter plan, replace the spreadsheet",
          href: "/solutions",
          iconPath: "M3 21V9l9-5 9 5v12M7 21v-7h10v7M7 17h10",
        },
        {
          label: "Two to five sites",
          description: "Business plan, transfers between them",
          href: "/solutions",
          iconPath: "M3 21V11l5-3 5 3v10M13 21V8l4-3 4 3v13",
        },
        {
          label: "Starting fresh",
          description: "Demo data and opening stock",
          href: "/solutions",
          iconPath: "M5 4l14 8-14 8z",
        },
      ],
    },
  ],
  promo: {
    title: "Not sure which setup fits your warehouse?",
    text: "Tell us what you store and we will map your shelves and flows with you.",
    action: "Talk to us",
    href: "/contact",
  },
};

const RESOURCES_MENU: TMegaMenu = {
  columns: [
    {
      heading: "Learn",
      items: [
        {
          label: "Help center",
          description: "Short answers for every screen",
          href: "/contact",
          iconPath: "M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 5v16",
        },
        {
          label: "Live walkthroughs",
          description: "Every Tuesday, free",
          href: "/contact",
          iconPath: "M5 4l14 8-14 8z",
        },
      ],
    },
    {
      heading: "Get help",
      items: [
        {
          label: "Report a problem",
          description: "From the Help button on any page",
          href: "/contact",
          iconPath: "M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4",
        },
        {
          label: "Contact sales",
          description: "Pricing and demos",
          href: "/contact",
          iconPath: "M4 5h16v11H8l-4 4z",
        },
      ],
    },
  ],
  promo: {
    title: "New here? Start with the 2-minute overview",
    text: "See the whole flow before you sign up.",
    action: "Book a demo",
    href: "/contact",
  },
};

export const NAV_ENTRIES: TNavEntry[] = [
  { kind: "menu", label: "Features", menu: FEATURES_MENU },
  { kind: "menu", label: "Solutions", menu: SOLUTIONS_MENU },
  { kind: "link", label: "Pricing", href: "/pricing" },
  { kind: "link", label: "Demo login", href: "/login" },
  { kind: "menu", label: "Resources", menu: RESOURCES_MENU },
];
