import Image from "next/image";
import { ButtonLink } from "@/modules/public/ui/ButtonLink";
import { SectionHeading, Underline } from "@/modules/public/ui/SectionHeading";

export function FingertipsSection() {
  return (
    <section
      data-on-primary
      className="bg-linear-to-b from-primary from-62% to-canvas to-62% py-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-page flex-col gap-11 px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <SectionHeading
            onPrimary
            eyebrow="At your fingertips"
            title={
              <>
                Know your stock and <Underline onPrimary>grow your business</Underline>
              </>
            }
          />
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/register-company" variant="dark" className="min-h-14">
              Start free trial
            </ButtonLink>
            <ButtonLink
              href="/login"
              variant="outline"
              className="min-h-14 border-canvas text-primary-active"
            >
              Explore demo account
            </ButtonLink>
          </div>
        </div>
        <div className="grid overflow-clip rounded-md bg-canvas shadow-float lg:grid-cols-5">
          <SalesSummaryPreview />
          <Image
            src="/images/landing/manager-in-aisle.svg"
            alt="Illustration: a warehouse manager checks stock on a tablet between shelves of boxes"
            width={600}
            height={440}
            className="size-full object-cover lg:order-last lg:col-span-2"
          />
        </div>
      </div>
    </section>
  );
}

function SalesSummaryPreview() {
  return (
    <div
      aria-hidden="true"
      className="grid content-center gap-4 bg-surface-soft p-5 text-sm sm:grid-cols-2 sm:p-10 lg:col-span-3"
    >
      <div className="rounded-sm bg-canvas p-5">
        <p className="font-bold">Sales activity</p>
        <p className="mt-2 text-3xl text-primary">458</p>
        <p className="text-muted">To be packed</p>
      </div>
      <div className="rounded-sm bg-canvas p-5">
        <p className="font-bold">Inventory summary</p>
        <p className="mt-2 text-3xl">13,215</p>
        <p className="text-muted">In hand</p>
      </div>
      <div className="rounded-sm bg-canvas p-5 sm:col-span-2">
        <p className="font-bold">Sales order summary</p>
        <svg viewBox="0 0 300 70" className="mt-3 h-auto w-full fill-none stroke-primary">
          <polyline
            points="0,60 30,50 60,55 90,30 120,40 150,20 180,35 210,15 240,28 270,10 300,18"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    </div>
  );
}
