import { Link } from "@/components/navigation/Link";
import {
  CONTACT_DETAILS,
  FOOTER_COLUMNS,
  HELP_QUESTIONS,
} from "@/modules/public/layout/footer.data";
import { ButtonLink } from "@/modules/public/ui/ButtonLink";
import { Logo } from "@/modules/shared/brand/Logo";

// The design also has free tools, a learn hub, social links, an edition picker and legal pages.
// They have no planned route yet, so they are left out instead of linking nowhere.
export function SiteFooter() {
  return (
    <footer className="bg-ink text-on-dark">
      <div className="mx-auto flex max-w-page flex-col gap-14 px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3 lg:col-span-2">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h2 className="font-bold text-canvas">{column.heading}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-block py-1.5 text-sm hover:text-canvas hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <HelpPanel />
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-body pt-8 text-sm sm:flex-row">
          <Logo className="text-canvas" />
          <p>© 2026 StockFlow · Made in Dhaka</p>
        </div>
      </div>
    </footer>
  );
}

// Help center and problem reports only: live chat is out of scope in the PRD.
function HelpPanel() {
  return (
    <section aria-labelledby="footer-help" className="rounded-md bg-canvas p-6 text-ink">
      <h2 id="footer-help" className="text-lg font-bold">
        Need help?
      </h2>
      <p className="mt-1 text-sm text-muted">
        Short answers first. Still stuck? Report the problem and we answer in the app and by email.
      </p>
      <ul className="mt-3">
        {HELP_QUESTIONS.map((question) => (
          <li key={question.label}>
            <Link
              href={question.href}
              className="inline-block py-1.5 text-sm font-semibold text-primary-active hover:underline"
            >
              {question.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        <ButtonLink href="/contact" className="min-h-11 px-4 text-sm">
          Report a problem
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline" className="min-h-11 px-4 text-sm">
          Help center
        </ButtonLink>
      </div>
      <p className="mt-5 border-t border-hairline-soft pt-4 text-sm text-muted">
        {CONTACT_DETAILS.hours}
        <br />
        {CONTACT_DETAILS.phone} · {CONTACT_DETAILS.email}
      </p>
    </section>
  );
}
