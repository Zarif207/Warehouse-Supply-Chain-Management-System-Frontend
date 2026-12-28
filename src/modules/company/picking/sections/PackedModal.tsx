import { Check, Printer } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { Link } from "@/components/navigation/Link";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { formatMoney } from "@/lib/money";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TPackingLine, TPickOrder } from "../picking.types";

type TPackedModalProps = {
  order: TPickOrder | null;
  companySlug: string;
  canAssign: boolean;
  pieces: number;
  lines: TPackingLine[];
  onClose: () => void;
};

export function PackedModal(props: TPackedModalProps) {
  const { order, companySlug, canAssign, pieces, lines, onClose } = props;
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
      <MultipageModal.Page
        id="packed"
        title="Packed"
        description={order ? `${order.soNumber} for ${order.shop.name}` : undefined}
        isFinal
      >
        <div className="bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-4 px-8 pt-8">
            <div className="pb-5">
              <p className="font-semibold">In the box</p>
              <p className="text-display-xl">
                {pieces} <span className="text-title-sm">pieces</span>
              </p>
            </div>
            <div className="hidden w-48 flex-col items-center sm:flex">
              <div className="grid w-full grid-cols-6 gap-1 rounded-t-sm bg-canvas p-3">
                {lines
                  .flatMap((line) =>
                    Array.from({ length: Math.min(line.quantity, 6) }, (_, index) => (
                      <PackArt
                        key={`${line.salesOrderItemId}-${index}`}
                        kind={packKindOf(line.product.name)}
                        className={cn("size-6", toneOf(line.product.name).art)}
                      />
                    )),
                  )
                  .slice(0, 12)}
              </div>
              <div className="flex h-12 w-full items-stretch justify-center rounded-b-sm bg-pack-brown">
                <span className="w-10 bg-pack-brown-soft" />
              </div>
            </div>
          </div>
          <div className="road h-4" />
        </div>
        <MultipageModal.Body>
          <div className="flex items-center gap-4" role="status">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
              <Check className="size-6" />
            </span>
            <div>
              <h2 className="text-title-md">The invoice is made</h2>
              <p className="text-body-sm text-muted">
                {order?.shop.name}, {formatMoney(order?.totalAmount ?? "0")}
                {invoice ? `, ${invoice.invoiceNumber}` : ""}
              </p>
            </div>
          </div>
        </MultipageModal.Body>
        <MultipageModal.Footer>
          <BaseButton asChild variant="secondary">
            <Link href={`${base}/picking`}>Back to orders to pick</Link>
          </BaseButton>
          {invoice ? (
            <BaseButton asChild>
              <Link href={`${base}/invoices/${invoice.id}`}>
                <Printer />
                Print the invoice
              </Link>
            </BaseButton>
          ) : null}
          {canAssign ? (
            <BaseButton asChild>
              <Link href={`${base}/dispatch?assign=${order?.id}`}>Give it to somebody</Link>
            </BaseButton>
          ) : null}
        </MultipageModal.Footer>
      </MultipageModal.Page>
    </MultipageModal>
  );
}
