// Header and footer copy from the design (SiteNav, SiteFooter). An item without an href is a page
// that does not exist yet, so it is shown as plain text.
export type TMenuItem = { title: string; text: string; href?: string };
export type TMenu = {
  label: string;
  columns: { head: string; items: TMenuItem[] }[];
  promo: { title: string; text: string; cta: string };
};

const item = (title: string, text: string, href?: string): TMenuItem => ({ title, text, href });
const features = "/features";

export const featuresMenu: TMenu = {
  label: "Features",
  promo: {
    title: "See a delivery go from dock to doorstep in 20 minutes",
    text: "A live walkthrough with your own products, every Tuesday at 4:00 pm.",
    cta: "Save a seat",
  },
  columns: [
    {
      head: "Stock",
      items: [
        item("Products and cartons", "Codes, barcodes, pieces per carton", features),
        item("Warehouse map", "Zones, racks and shelves in colour", `${features}#bins`),
        item("Batches, expiry and recall", "First expiry ships first", `${features}#pick`),
        item("Barcode scanning", "Any phone camera, works offline", features),
      ],
    },
    {
      head: "Buying",
      items: [
        item("Purchase orders", "Owner approval, manager limits", `${features}#receive`),
        item("Receiving and quality", "Good, damaged and missing", `${features}#receive`),
        item("Supplier portal", "Suppliers accept and give dates", features),
        item("Reorder planner", "Suggests, never orders by itself", features),
      ],
    },
    {
      head: "Selling",
      items: [
        item("Sales orders", "Stock reserved on confirm", `${features}#reserve`),
        item("Pick, pack and deliver", "Shelf order, 6-digit delivery code", `${features}#pick`),
        item("Transfers", "Track stock on the road", `${features}#transfer`),
        item("Returns", "Quarantine first, manager decides", features),
      ],
    },
    {
      head: "Money and insight",
      items: [
        item("Shop payments and dues", "Baki, credit limits, overdue", features),
        item("Stock movements", "Every change, permanent", `${features}#audit`),
        item("AI assistant", "Plain answers, never changes data", `${features}#ai`),
        item("Dashboard and alerts", "Each role sees its own", features),
      ],
    },
  ],
};

export const solutionsMenu: TMenu = {
  label: "Solutions",
  promo: {
    title: "Not sure which setup fits your warehouse?",
    text: "Tell us what you store and we will map your shelves and flows with you.",
    cta: "Talk to us",
  },
  columns: [
    {
      head: "By business",
      items: [
        item("FMCG distributors", "Fast movers, short shelf life"),
        item("Food and drink wholesale", "Batch recall in seconds"),
        item("E-commerce sellers", "Many small orders, no overselling"),
        item("Household goods", "Cartons in, pieces out"),
      ],
    },
    {
      head: "By size",
      items: [
        item("One warehouse", "Starter plan, replace the spreadsheet"),
        item("Two to five sites", "Business plan, transfers between them"),
        item("Starting fresh", "Demo data and opening stock"),
      ],
    },
  ],
};

export const resourcesMenu: TMenu = {
  label: "Resources",
  promo: {
    title: "New here? Start with the 2-minute overview",
    text: "See the whole flow before you sign up.",
    cta: "Book a demo",
  },
  columns: [
    {
      head: "Learn",
      items: [
        item("Help center", "Short answers for every screen"),
        item("Live walkthroughs", "Every Tuesday, free", "/contact"),
        item("Blog", "Warehouse tips and news"),
      ],
    },
    {
      head: "Get help",
      items: [
        item("Report a problem", "From the Help button on any page"),
        item("Contact sales", "Pricing and demos", "/contact"),
        item("System status", "Uptime and incidents"),
      ],
    },
  ],
};

export const appLinks = [
  { label: "Inventory", href: "/" },
  { label: "Purchasing", href: "/features#receive" },
  { label: "Receiving", href: "/features#receive" },
  { label: "Sales", href: "/pricing" },
  { label: "Delivery", href: "/features#pick" },
  { label: "All features", href: "/features" },
];

type TFooterColumn = { title: string; links: { label: string; href?: string }[] };

const links = (href: string | undefined, ...labels: string[]) =>
  labels.map((label) => ({ label, href }));

export const footerColumns: TFooterColumn[] = [
  {
    title: "Explore StockFlow",
    links: [
      ...links(
        features,
        "Purchasing",
        "Inventory management",
        "Warehouses and shelves",
        "Order fulfilment",
        "Transfers and returns",
      ),
      { label: "AI in StockFlow", href: `${features}#ai` },
      { label: "All features", href: features },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Compare plans", href: "/pricing#compare" },
      { label: "Schedule a demo", href: "/contact" },
      { label: "Setup guide", href: "/register-company" },
      { label: "Partner program" },
    ],
  },
  {
    title: "Resources",
    links: [
      ...links(undefined, "Help documentation", "Frequently asked questions"),
      { label: "Live walkthroughs", href: "/contact" },
      ...links(undefined, "Report a problem", "Support", "What's new"),
    ],
  },
];

export const footerRows = [
  {
    title: "Solutions",
    links: [
      ...links(
        undefined,
        "FMCG distribution",
        "Food and drink wholesale",
        "E-commerce fulfilment",
        "Household goods",
        "Multi-warehouse businesses",
      ),
      { label: "Starter plan for one warehouse", href: "/pricing" },
    ],
  },
  {
    title: "Free tools",
    links: links(
      undefined,
      "Barcode generator",
      "Shelf code generator",
      "Reorder point calculator",
      "Product code generator",
      "Packing slip generator",
      "Safety stock calculator",
    ),
  },
  {
    title: "Learn hub",
    links: links(
      undefined,
      "What is warehouse management?",
      "What is FEFO picking?",
      "What is a stock ledger?",
      "Supply chain dictionary",
    ),
  },
];
