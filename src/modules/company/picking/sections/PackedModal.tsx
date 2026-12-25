import { PackageCheck } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import type { TPickOrder } from "../picking.types";

type TPackedModalProps = {
  order: TPickOrder | null;
  companySlug: string;
  canAssign: boolean;
  onClose: () => void;
};

// The invoice is made by packing, so the result says its number.
export function PackedModal(props: TPackedModalProps) {
  const { order, companySlug, canAssign, onClose } = props;
  const base = `/workspace/${companySlug}`;
  const invoice = order?.invoices.find((item) => item.isCurrent);

  return (
    <MultipageModal
      open={order !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      initialPageId="packed"
    >
      <MultipageModal.Page id="packed" title="Packed" hideHeader isFinal>
        <div className="flex flex-col items-center gap-6 px-6 py-10 text-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-success-soft text-success">
            <PackageCheck className="size-10" aria-hidden="true" />
          </span>
          <div role="status" className="flex flex-col gap-1">
            <p className="text-display-xl text-balance">Packed</p>
            <p className="text-body-md text-muted">
              {invoice ? `Invoice ${invoice.invoiceNumber} is made` : "The invoice is made"}:{" "}
              {order?.shop.name}, {formatMoney(order?.totalAmount ?? "0")}.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3">
            <ShowIf condition={canAssign}>
              <Button asChild size="lg">
                <Link href={`${base}/dispatch?assign=${order?.id}`}>Give it to somebody</Link>
              </Button>
            </ShowIf>
            <ShowIf condition={invoice !== undefined}>
              <Button asChild size="lg" variant="secondary">
                <Link href={`${base}/invoices/${invoice?.id}`}>Print the invoice</Link>
              </Button>
            </ShowIf>
            <Button asChild size="lg" variant="ghost">
              <Link href={`${base}/picking`}>Back to orders to pick</Link>
            </Button>
          </div>
        </div>
      </MultipageModal.Page>
    </MultipageModal>
  );
}
