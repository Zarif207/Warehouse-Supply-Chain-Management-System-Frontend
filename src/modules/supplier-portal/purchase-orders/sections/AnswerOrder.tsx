import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SegmentedControl } from "@/components/SegmentedControl";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { OrderLines } from "../../OrderLines";
import { piecesOf } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import type { useAnswerPortalOrder } from "../../services/portal.service.hooks";
import { NoPanel } from "./NoPanel";
import { OrderHead } from "./OrderHead";
import { YesPanel } from "./YesPanel";

type TSide = "yes" | "no";

type TAnswerOrderProps = {
  order: TPortalOrder;
  companyName: string;
  answer: ReturnType<typeof useAnswerPortalOrder>;
};

// The company asks, the supplier says yes with a day or no with a reason (18.4).
export function AnswerOrder(props: TAnswerOrderProps) {
  const { order, companyName, answer } = props;
  const asked = useSearchParams().get("answer");
  // The home screen's "Say no" opens this page on that side.
  const [side, setSide] = useState<TSide>(asked === "no" ? "no" : "yes");
  const { items, deliverTo } = order;
  const what =
    items.length === 1
      ? `${formatCount(items[0].quantityOrdered)} ${items[0].product.name}`
      : `${formatCount(piecesOf(order))} pieces`;

  return (
    <>
      <OrderHead
        order={order}
        companyName={companyName}
        title={`Can you bring ${what} to ${deliverTo.name}?`}
      />
      <ShowIf condition={items.length > 1}>
        <Panel className="px-4 py-2 sm:px-8">
          <OrderLines items={items} showPrices />
        </Panel>
      </ShowIf>
      {/* One panel at a time on a phone; both side by side from a tablet up. */}
      <Panel className="flex justify-center p-3 md:hidden">
        <SegmentedControl
          label="Your answer"
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          value={side}
          onChange={setSide}
          className="w-full"
        />
      </Panel>
      <div className="grid gap-5 md:grid-cols-2">
        <YesPanel
          order={order}
          answer={answer}
          isActive={side === "yes"}
          onPick={() => setSide("yes")}
          className={cn(side !== "yes" && "max-md:hidden")}
        />
        <NoPanel
          order={order}
          companyName={companyName}
          answer={answer}
          isActive={side === "no"}
          onPick={() => setSide("no")}
          className={cn(side !== "no" && "max-md:hidden")}
        />
      </div>
    </>
  );
}
