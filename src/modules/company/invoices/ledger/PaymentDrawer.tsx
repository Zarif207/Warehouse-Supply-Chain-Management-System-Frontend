import { ShopArt } from "@/components/art/ShopArt";
import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { formatDate, formatMoment } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type { TShopPayment } from "../invoices.types";
import { methodLabels } from "../money";

type TPaymentDrawerProps = {
  base: string;
  shopName: string;
  // Kept after closing, so the panel does not go blank while it slides away.
  payment: TShopPayment | undefined;
  isOpen: boolean;
  onClose: () => void;
};

export function PaymentDrawer(props: TPaymentDrawerProps) {
  const { base, shopName, payment, isOpen, onClose } = props;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="payment">
      <Drawer.Page
        id="payment"
        title={payment ? `Payment of ${formatMoney(payment.amount)}` : "Payment"}
      >
        {payment ? (
          <div className="bg-primary text-on-primary">
            <div className="flex items-end justify-between gap-3 px-5 pt-5">
              <div>
                <p className="font-semibold">
                  {methodLabels[payment.method]} from {shopName}
                </p>
                <p className="text-display-lg">{formatMoney(payment.amount)}</p>
              </div>
              <ShopArt awning="text-primary-soft" className="w-24" />
            </div>
            <div className="road h-4" />
          </div>
        ) : null}
        <Drawer.Body>{payment ? <Facts base={base} payment={payment} /> : null}</Drawer.Body>
      </Drawer.Page>
    </Drawer>
  );
}

function Facts(props: { base: string; payment: TShopPayment }) {
  const { base, payment } = props;
  const taker = payment.receivedBy.name;

  return (
    <dl className="divide-y divide-hairline">
      <ShowIf condition={payment.reversesPaymentId !== null}>
        <p className="py-3 text-body-sm text-warning">This takes back an earlier payment.</p>
      </ShowIf>
      <Fact label="Paid on">{formatDate(payment.paidOn)}</Fact>
      <Fact label="How">{methodLabels[payment.method]}</Fact>
      <Fact label="Reference">{payment.reference ?? "Not written"}</Fact>
      <Fact label="Taken by">{payment.deliveryId ? `${taker}, at the door` : taker}</Fact>
      <Fact label="The money is">
        {payment.collectionStatus === "WITH_COLLECTOR" ? `With ${taker}` : "Handed in"}
      </Fact>
      {payment.handedInConfirmedBy && payment.handedInAt ? (
        <Fact label="Hand-in confirmed by">
          {payment.handedInConfirmedBy.name}, {formatMoment(payment.handedInAt)}
        </Fact>
      ) : null}
      <Fact label="Used for">
        {payment.allocations.map((part) => (
          <span key={part.salesOrder.id} className="block">
            <Link href={`${base}/sales-orders/${part.salesOrder.id}`} className="underline">
              {part.salesOrder.soNumber}
            </Link>
            , {formatMoney(part.amount)}
          </span>
        ))}
      </Fact>
    </dl>
  );
}

function Fact(props: { label: string; children: ReactNode }) {
  const { label, children } = props;
  return (
    <div className="flex justify-between gap-4 py-3 text-body-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-semibold break-words">{children}</dd>
    </div>
  );
}
