import { Check } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";

export type TDelivered = { message: string; invoiceId: string | null };

type TDeliveredModalProps = {
  result: TDelivered | null;
  companySlug: string;
  onClose: () => void;
};

export function DeliveredModal(props: TDeliveredModalProps) {
  const { result, companySlug, onClose } = props;
  const base = `/workspace/${companySlug}`;

  return (
    <MultipageModal
      open={result !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      initialPageId="delivered"
    >
      <MultipageModal.Page id="delivered" title="Delivered" hideHeader isFinal>
        <div className="flex flex-col items-center gap-6 px-6 py-10 text-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-success-soft text-success">
            <Check className="size-10" aria-hidden="true" />
          </span>
          <div role="status" className="flex flex-col gap-1">
            <p className="text-display-xl">Delivered</p>
            <p className="text-body-md text-muted">{result?.message}</p>
          </div>
          <div className="flex w-full flex-col gap-3">
            <Button asChild size="lg">
              <Link href={`${base}/dispatch`}>Back to deliveries</Link>
            </Button>
            <ShowIf condition={!!result?.invoiceId}>
              <Button asChild size="lg" variant="secondary">
                <Link href={`${base}/invoices/${result?.invoiceId}`}>Open the invoice</Link>
              </Button>
            </ShowIf>
          </div>
        </div>
      </MultipageModal.Page>
    </MultipageModal>
  );
}
