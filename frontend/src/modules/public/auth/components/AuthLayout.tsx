import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { AuthInventoryPreview } from "@/modules/public/auth/components/AuthInventoryPreview";

type AuthLayoutProps = {
  children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-dvh w-full grid-cols-1 bg-canvas lg:grid-cols-2">
      <aside className="hidden min-w-0 flex-col justify-between gap-10 border-r border-hairline-soft bg-surface-soft p-8 lg:flex xl:p-12">
        <Link href="/" aria-label="StockFlow home" className="w-fit rounded-sm">
          <Logo />
        </Link>

        <div className="mx-auto w-full max-w-xl">
          <p className="text-caption-sm font-semibold uppercase tracking-wider text-primary">
            Warehouse operations, connected
          </p>

          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink xl:text-4xl">
            Know what&apos;s in stock.
            <br />
            Know what moves next.
          </h2>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            Keep purchasing, receiving, inventory and orders connected in one
            clear workspace.
          </p>

          <AuthInventoryPreview />
        </div>

        <p className="text-caption-sm text-muted">
          A clearer view of every warehouse operation.
        </p>
      </aside>

      <section className="flex min-h-dvh min-w-0 flex-col px-5 py-6 sm:px-8 sm:py-8 lg:px-10 xl:px-14">
        <header className="flex min-h-10 items-center justify-between lg:justify-end">
          <Link
            href="/"
            aria-label="StockFlow home"
            className="rounded-sm lg:hidden"
          >
            <Logo />
          </Link>

          <Link
            href="/"
            className="text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            Back to home
          </Link>
        </header>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8 sm:py-12">
          {children}
        </div>

        <footer className="text-center text-caption-sm text-muted">
          Secure access for your company workspace.
        </footer>
      </section>
    </main>
  );
}
