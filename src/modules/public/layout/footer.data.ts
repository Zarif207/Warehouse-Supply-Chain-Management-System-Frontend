export type TFooterColumn = {
  heading: string;
  links: { label: string; href: string }[];
};

// Only links with a built or planned page. The design has more (see the note in SiteFooter).
export const FOOTER_COLUMNS: TFooterColumn[] = [
  {
    heading: "Explore StockFlow",
    links: [
      { label: "Purchasing", href: "/features" },
      { label: "Inventory management", href: "/features" },
      { label: "Warehouses and shelves", href: "/features" },
      { label: "Order fulfilment", href: "/features" },
      { label: "Transfers and returns", href: "/features" },
      { label: "AI in StockFlow", href: "/features" },
      { label: "All features", href: "/features" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "FMCG distribution", href: "/solutions" },
      { label: "Food and drink wholesale", href: "/solutions" },
      { label: "E-commerce fulfilment", href: "/solutions" },
      { label: "Household goods", href: "/solutions" },
      { label: "Multi-warehouse businesses", href: "/solutions" },
      { label: "Starter plan for one warehouse", href: "/pricing" },
    ],
  },
  {
    heading: "Get started",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Compare plans", href: "/pricing" },
      { label: "Schedule a demo", href: "/contact" },
      { label: "Live walkthroughs", href: "/contact" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const HELP_QUESTIONS = [
  { label: "How do I create a purchase order?", href: "/contact" },
  { label: "Which plan fits me?", href: "/pricing" },
  { label: "How do I enter opening stock?", href: "/contact" },
];

// Placeholder from the design: replace with the real contact details before launch.
export const CONTACT_DETAILS = {
  hours: "Sat to Thu, 9:00 to 18:00",
  phone: "01700-555-000",
  email: "support@stockflow.example",
};
