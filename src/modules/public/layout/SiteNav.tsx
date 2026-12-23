import { Link } from "@/components/navigation/Link";
import { MegaMenu } from "@/modules/public/layout/MegaMenu";
import { MobileMenu } from "@/modules/public/layout/MobileMenu";
import { ButtonLink } from "@/modules/public/ui/ButtonLink";
import { Logo } from "@/modules/shared/brand/Logo";

// Light by default. A page that opens with a dark hero puts `data-dark-hero` on it, and the
// `over-dark-hero:` classes follow, so the header needs no JavaScript or pathname for this.
export function SiteNav() {
  return (
    <header className="relative z-40 border-b border-hairline-soft bg-canvas over-dark-hero:border-body over-dark-hero:bg-ink">
      <div className="mx-auto flex min-h-19 max-w-page items-center justify-between gap-1 px-5 lg:gap-2 lg:px-8">
        <Link href="/" aria-label="StockFlow home">
          <Logo className="over-dark-hero:text-canvas" />
        </Link>
        <MegaMenu />
        <div className="hidden items-center gap-1 md:flex">
          <Link
            href="/login"
            className="flex min-h-11 items-center px-1.5 text-sm font-semibold whitespace-nowrap text-ink hover:text-primary lg:px-3 lg:text-base over-dark-hero:text-canvas over-dark-hero:hover:text-highlight"
          >
            Sign in
          </Link>
          <ButtonLink
            href="/register-company"
            className="min-h-11 px-3 text-sm whitespace-nowrap lg:px-5 lg:text-base"
          >
            Start free trial
          </ButtonLink>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
