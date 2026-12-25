import { Printer } from "lucide-react";
import { useCallback, useState } from "react";
import { Link } from "@/components/navigation/Link";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { MultipageModal } from "@/components/reusable-components/modal/multipage-modal/MultipageModal";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import type { TReceipt } from "@/modules/company/purchase-orders/purchase-orders.types";
import { countWord } from "../../receiving-calc";
import type { TArrival } from "../../receiving.types";
import { PrintSheet } from "../PrintSheet";
import { FlowSteps } from "./FlowSteps";
import { ReceiptPaper } from "./ReceiptPaper";

type TReceiptStepProps = {
  receipt: TReceipt;
  arrival: TArrival;
  companyName: string;
  // What the good pieces add to the supplier's balance; null when prices are hidden.
  owed: string | null;
  base: string;
  onClose: () => void;
  onNextDelivery: () => void;
};

export function ReceiptStep(props: TReceiptStepProps) {
  const { receipt, arrival, companyName, owed, base, onClose, onNextDelivery } = props;
  const [isPrinting, setPrinting] = useState(false);
  const stopPrinting = useCallback(() => setPrinting(false), []);

  const good = receipt.items.reduce((sum, item) => sum + item.quantityGood, 0);
  const damaged = receipt.items.reduce((sum, item) => sum + item.quantityDamaged, 0);
  const expected = arrival.lines.reduce((sum, line) => sum + line.quantityOutstanding, 0);
  const missing = expected - good;

  // The button names the shelf only when everything good goes to one known place.
  const goodItems = receipt.items.filter((item) => item.quantityGood > 0);
  const productId = goodItems.every((item) => item.product.id === goodItems[0]?.product.id)
    ? goodItems[0]?.product.id
    : undefined;
  const shelf = arrival.lines.find((line) => line.product.id === productId)?.suggestedShelf;
  const putawayHref = `${base}/receiving/putaway${productId ? `?product=${productId}` : ""}`;

  return (
    <>
      <MultipageModal.Body>
        <FlowSteps current={3} />
        <ReceiptPaper receipt={receipt} arrival={arrival} companyName={companyName} />

        <ShowIf condition={good > 0}>
          <div className="flex flex-col gap-3 rounded-md border border-hairline p-4">
            <p className="text-title-md">Next</p>
            <p className="text-body-sm text-muted">
              {countWord(good, "piece")} wait in the receiving area. Nobody can sell them until they
              are on a shelf.
            </p>
            <BaseButton asChild size="lg">
              {/* Closed first: the page behind keeps its state when the next one opens. */}
              <Link href={putawayHref} onClick={onClose}>
                {shelf
                  ? `Put ${formatCount(good)} on shelf ${shelf.code}`
                  : `Put ${formatCount(good)} on a shelf`}
              </Link>
            </BaseButton>
          </div>
        </ShowIf>

        <div className="flex flex-col gap-1 rounded-md border border-hairline p-4">
          <p className="text-title-sm">
            {missing > 0
              ? `${arrival.supplier.name} owes ${countWord(missing, "piece")}`
              : "Everything that was expected has arrived"}
          </p>
          <ShowIf condition={missing > 0}>
            <p className="text-body-sm text-muted">The order stays open.</p>
          </ShowIf>
          <ShowIf condition={damaged > 0}>
            <p className="text-body-sm text-muted">
              {countWord(damaged, "damaged piece")} went to quarantine. The owner or a manager
              decides what happens with them.
            </p>
          </ShowIf>
          {owed && good > 0 ? (
            <p className="text-body-sm text-muted">
              {formatMoney(owed)} is now owed to {arrival.supplier.name} for the good pieces.
            </p>
          ) : null}
        </div>
      </MultipageModal.Body>
      <MultipageModal.Footer>
        <BaseButton variant="secondary" onClick={() => setPrinting(true)}>
          <Printer aria-hidden="true" />
          Print
        </BaseButton>
        <BaseButton variant={good > 0 ? "secondary" : "primary"} onClick={onNextDelivery}>
          Next delivery
        </BaseButton>
      </MultipageModal.Footer>
      <ShowIf condition={isPrinting}>
        <PrintSheet onDone={stopPrinting}>
          <ReceiptPaper receipt={receipt} arrival={arrival} companyName={companyName} />
        </PrintSheet>
      </ShowIf>
    </>
  );
}
