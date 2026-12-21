import { Link } from "@/components/navigation/Link";

const paths = [
  {
    title: "Already a customer?",
    text: "Use the Help button on any page: short answers first, then a problem report we answer in the app and by email.",
    link: { label: "Sign in", href: "/login" },
  },
  {
    title: "Moving from spreadsheets?",
    text: "Send us your file. Upload products and opening stock in one go during setup, or start with demo data.",
    link: { label: "Start your setup", href: "/register-company" },
  },
  {
    title: "Just looking?",
    text: "Sign in to the demo company as an owner, manager, staff member or supplier.",
    link: { label: "Try the demo", href: "/login" },
  },
];

export function OtherPathsSection() {
  return (
    <section aria-label="Other ways to start" className="bg-surface-soft py-16">
      <ul className="mx-auto grid max-w-310 gap-6 px-4 sm:px-8 md:grid-cols-3">
        {paths.map((path) => (
          <li key={path.title} className="flex flex-col gap-3 rounded-md bg-canvas p-6">
            <h2 className="text-title-md">{path.title}</h2>
            <p className="text-body-sm text-muted">{path.text}</p>
            <Link href={path.link.href} className="mt-auto w-fit font-semibold text-site-strong">
              {path.link.label} →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
