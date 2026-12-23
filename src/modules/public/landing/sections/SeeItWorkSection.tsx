import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { PurchasePreview, SalesPreview } from "@/modules/public/landing/previews/OrderFlowPreviews";
import { CheckList } from "@/modules/public/ui/CheckList";
import { SectionHeading, Underline } from "@/modules/public/ui/SectionHeading";
import { TextLink } from "@/modules/public/ui/TextLink";

const BUYING_POINTS = [
  "Draft orders from the reorder planner",
  "Manager approval limits set by the owner",
  "Good, damaged and missing at the dock",
  "Batch and expiry recorded on arrival",
  "Pay suppliers only for good pieces",
];

const SELLING_POINTS = [
  "Stock reserved the moment you confirm",
  "Pick lists in shelf order",
  "Scan to pick, wrong batch rejected",
  "6-digit delivery code at the shop",
  "Dues, part payments and returns in one place",
];

export function SeeItWorkSection() {
  return (
    <section className="bg-canvas py-20 lg:py-24">
      <div className="mx-auto flex max-w-page flex-col gap-16 px-5 sm:px-8">
        <SectionHeading
          eyebrow="See it work"
          title={
            <>
              Everything you need, from <Underline>purchase to delivery</Underline>
            </>
          }
        />
        <FlowRow
          title="Buy on time, check what arrives"
          text="Approve a purchase order, check the delivery at the dock, and watch the stock update itself, all in one flow."
          points={BUYING_POINTS}
          linkContext="about buying and receiving"
          preview={<PurchasePreview />}
        />
        <FlowRow
          isPreviewFirst
          title="Sell what you have, ship it fast"
          text="Confirming an order reserves its stock and sends it to the pick list. The shop's 6-digit code marks it delivered."
          points={SELLING_POINTS}
          linkContext="about selling and delivery"
          preview={<SalesPreview />}
        />
      </div>
    </section>
  );
}

type TFlowRowProps = {
  title: string;
  text: string;
  points: string[];
  linkContext: string;
  preview: ReactNode;
  isPreviewFirst?: boolean;
};

function FlowRow(props: TFlowRowProps) {
  const { title, text, points, linkContext, preview, isPreviewFirst = false } = props;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-bold sm:text-3xl">{title}</h3>
        <p className="text-lg leading-relaxed text-body">{text}</p>
        <CheckList items={points} />
        <TextLink href="/features" context={linkContext}>
          Learn more
        </TextLink>
      </div>
      <div
        aria-hidden="true"
        className={cn("rounded-md bg-surface-soft p-5 sm:p-10", isPreviewFirst && "lg:order-first")}
      >
        {preview}
      </div>
    </div>
  );
}
