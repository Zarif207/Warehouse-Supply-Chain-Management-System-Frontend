import Link from "next/link";

type TSolutionsCtaSectionProps = {
  title: string;
  ctaLabel: string;
  ctaHref: string;
};

export function SolutionsCtaSection(props: TSolutionsCtaSectionProps) {
  const { title, ctaLabel, ctaHref } = props;

  return (
    <section aria-labelledby="solutions-cta-title" className="bg-primary text-canvas">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-12 lg:py-16">
        <h2
          id="solutions-cta-title"
          className="max-w-3xl text-2xl font-bold tracking-tight sm:text-3xl"
        >
          {title}
        </h2>

        <Link
          href={ctaHref}
          className="shrink-0 rounded-lg bg-white px-5 py-3 text-caption font-medium text-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
