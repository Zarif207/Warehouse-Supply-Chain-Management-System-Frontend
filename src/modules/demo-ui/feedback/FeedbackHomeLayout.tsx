"use client";

import { PackagePlus, RotateCw, SearchX } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { products } from "../demo.data";
import { PageHeading, SectionHeading } from "../kit/Headings";
import { Notice } from "../kit/Notice";
import { Initials, RowsSkeleton } from "../kit/Rows";
import { Specimen } from "../lab/Specimen";
import { useDemoLoading } from "../useDemoLoading";

export function FeedbackHomeLayout() {
  return (
    <>
      <PageHeading title="Feedback" />
      <LoadingSpecimen />
      <EmptySpecimen />
      <ErrorSpecimen />
      <ToastSpecimen />
      <NoticeSpecimen />
    </>
  );
}

function LoadingSpecimen() {
  const [round, setRound] = useState(0);
  return (
    <Specimen
      ids={["B1"]}
      title="Loading"
      rule="Titles and buttons are there from the first moment. Only the rows wait, as grey shapes of the same height, so nothing jumps when they arrive."
    >
      <div className="flex flex-col gap-4 rounded-md border border-hairline-soft p-5">
        <SectionHeading
          title="Products"
          actions={
            <BaseButton variant="soft" onClick={() => setRound(round + 1)}>
              <RotateCw aria-hidden="true" />
              Load again
            </BaseButton>
          }
        />
        <ProductRows key={round} />
      </div>
    </Specimen>
  );
}

function ProductRows() {
  const isLoading = useDemoLoading();
  return (
    <CustomSuspense isLoading={isLoading} fallback={<RowsSkeleton rows={3} />}>
      <ul className="flex flex-col">
        {products.slice(0, 3).map((product) => (
          <li key={product.sku} className="flex h-18 items-center gap-4">
            <Initials name={product.name} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-title-md">{product.name}</span>
              <span className="text-body-sm text-muted">{product.sku}</span>
            </span>
            <span className="text-body-md tabular-nums">{product.price}</span>
          </li>
        ))}
      </ul>
    </CustomSuspense>
  );
}

function EmptySpecimen() {
  return (
    <Specimen
      ids={["B2"]}
      title="Nothing to show"
      rule="Say why it is empty and offer the one thing that fills it. “Nothing yet” and “nothing matches” are different, so they read differently."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <EmptyState
          icon={PackagePlus}
          title="No products yet"
          description="Add what you sell. You can bring a list from a file."
          action={<BaseButton>Add product</BaseButton>}
          className="rounded-md border border-hairline-soft"
        />
        <EmptyState
          icon={SearchX}
          title="No product matches “mngo”"
          description="Check the spelling, or search by SKU."
          action={<BaseButton variant="soft">Clear search</BaseButton>}
          className="rounded-md border border-hairline-soft"
        />
      </div>
    </Specimen>
  );
}

function ErrorSpecimen() {
  return (
    <Specimen
      ids={["B3"]}
      title="Something failed"
      rule="Only the part that failed shows the error, with the cause in plain words and a way to try again. The rest of the page keeps working."
    >
      <ErrorState
        title="Products did not load"
        message="The connection dropped. Your changes are safe."
        onRetry={() => toast.success("Products loaded")}
        className="rounded-md border border-hairline-soft"
      />
    </Specimen>
  );
}

function ToastSpecimen() {
  return (
    <Specimen
      ids={["B4"]}
      title="Toast"
      rule="Confirms a small thing that just happened, in a few words. It leaves by itself and waits while the pointer is on it. Errors people must fix belong next to the field, not here."
    >
      <div className="flex flex-wrap gap-3">
        <BaseButton variant="soft" onClick={() => toast.success("Link copied")}>
          Copy link
        </BaseButton>
        <BaseButton
          variant="soft"
          onClick={() =>
            toast.success("PO-2048 deleted", {
              action: { label: "Undo", onClick: () => toast.success("PO-2048 is back") },
            })
          }
        >
          Delete with undo
        </BaseButton>
        <BaseButton
          variant="soft"
          onClick={() =>
            toast.error("Not saved", { description: "The connection dropped. Try again." })
          }
        >
          Save without connection
        </BaseButton>
      </div>
    </Specimen>
  );
}

function NoticeSpecimen() {
  return (
    <Specimen
      ids={["B5"]}
      title="Notice on the page"
      rule="For something that stays true until someone acts. It sits next to what it is about, and carries the action that solves it."
    >
      <div className="flex flex-col gap-3">
        <Notice
          tone="warning"
          title="Your trial ends in 3 days"
          action={
            <BaseButton size="sm" className="self-start sm:self-center">
              Choose a plan
            </BaseButton>
          }
        >
          After that you can look, but not add orders.
        </Notice>
        <Notice tone="error" title="12 pieces are missing from this delivery">
          You counted 228, the order says 240. Count again or report the difference.
        </Notice>
        <Notice tone="success" title="All goods are on their shelves" />
        <Notice tone="info" title="Prices include VAT" />
      </div>
    </Specimen>
  );
}
