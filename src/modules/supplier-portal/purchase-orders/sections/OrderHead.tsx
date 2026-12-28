import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatWeekday } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { CompanyMark } from "../../CompanyMark";
import type { TPortalOrder } from "../../portal.types";
import { ProductArt } from "../../ProductArt";

type TOrderHeadProps = {
  order: TPortalOrder;
  companyName: string;
  // The question, or what the answer was.
  title: string;
  children?: ReactNode;
  className?: string;
};

// Who asks, what for, and by when: the top of an order's page (18.4).
export function OrderHead(props: TOrderHeadProps) {
  const { order, companyName, title, children, className } = props;
  const { poNumber, totalAmount, requestedDeliveryDate, deliverTo, notes, items } = order;
  const price = items.length === 1 ? ` (${formatMoney(items[0].unitBuyingPrice)} a piece)` : "";
  const wanted = requestedDeliveryDate
    ? `Wanted by ${formatWeekday(requestedDeliveryDate)}.`
    : "No day asked.";

  return (
    <Panel className={cn("flex flex-col gap-5 px-4 py-6 sm:px-8", className)}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-caption-sm text-muted">
        <Link href="/portal/purchase-orders" className="underline-offset-4 hover:underline">
          Purchase orders
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span aria-current="page" className="text-ink">
          {poNumber}
        </span>
      </nav>
      <div className="flex items-center gap-5">
        <CompanyMark name={companyName} className="size-14 text-title-sm max-sm:hidden" />
        <div className="min-w-0 flex-1">
          <h1 className="text-display-lg text-balance break-words">{title}</h1>
          <p className="text-body-sm text-muted">
            {poNumber} from {companyName}, {formatMoney(totalAmount)}
            {price}. {wanted}
          </p>
          <p className="text-body-sm text-muted">
            Deliver to {[deliverTo.name, deliverTo.address].filter(Boolean).join(", ")}
          </p>
          <ShowIf condition={notes !== null && notes !== ""}>
            <p className="mt-2 text-body-sm break-words">Note from them: {notes}</p>
          </ShowIf>
        </div>
        {items[0] ? (
          <ProductArt name={items[0].product.name} className="size-20 max-sm:hidden" />
        ) : null}
      </div>
      {children}
    </Panel>
  );
}
