import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDayMonth } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import type {
  TPurchaseOrderDetail,
  TPurchaseOrderRow,
} from "@/modules/company/purchase-orders/purchase-orders.types";
import { dateOfDay, dayOfMoment, sentOrders } from "../order-promises";
import type { TSupplierDetail } from "../suppliers.types";

type TSupplierFactsProps = {
  supplier: TSupplierDetail;
  // Undefined while the orders load or when they could not be read; the two order facts wait.
  orders: TPurchaseOrderRow[] | undefined;
  drawn: TPurchaseOrderDetail[] | undefined;
  isLoadingOrders: boolean;
};

export function SupplierFacts(props: TSupplierFactsProps) {
  const { supplier, orders, drawn, isLoadingOrders } = props;
  const broken = drawn ? brokenFact(drawn) : unknownFact;
  const refused = orders ? refusedFact(orders) : unknownFact;

  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      <Fact
        label="We owe"
        value={formatMoney(supplier.due)}
        note={
          supplier.paymentTermsDays === null
            ? "For good pieces received"
            : `We pay within ${supplier.paymentTermsDays} days`
        }
      />
      <Fact label="Arrived broken" {...broken} isLoading={isLoadingOrders} />
      <Fact label="Said no" {...refused} isLoading={isLoadingOrders} />
      <Fact
        label={supplier.contactPerson ?? "Contact"}
        value={supplier.phone ?? "No phone"}
        note={supplier.portalStatus === "ACTIVE" ? "Answers in the portal" : "Answers by phone"}
      >
        <ShowIf condition={Boolean(supplier.email || supplier.address || supplier.city)}>
          <span className="flex flex-col text-body-sm wrap-anywhere text-muted">
            <span>{supplier.email}</span>
            <span>{[supplier.address, supplier.city].filter(Boolean).join(", ")}</span>
          </span>
        </ShowIf>
      </Fact>
    </div>
  );
}

const unknownFact = { value: "Not known", note: "" };

// Counted over the orders on the time line.
function brokenFact(orders: TPurchaseOrderDetail[]) {
  const lines = orders.flatMap((order) =>
    order.receipts.flatMap((receipt) =>
      receipt.items.map((item) => ({ ...item, receivedAt: receipt.receivedAt })),
    ),
  );
  const arrived = lines.reduce((sum, line) => sum + line.quantityArrived, 0);
  if (arrived === 0) return { value: "Nothing", note: "Nothing has arrived yet" };
  const damaged = lines.reduce((sum, line) => sum + line.quantityDamaged, 0);
  const worst = lines.toSorted((a, b) => b.quantityDamaged - a.quantityDamaged)[0];
  return {
    value: `${damaged} of ${arrived}`,
    note:
      damaged === 0
        ? "Nothing broken"
        : `${worst.product.name}, ${formatDayMonth(dateOfDay(dayOfMoment(worst.receivedAt)))}`,
  };
}

function refusedFact(orders: TPurchaseOrderRow[]) {
  const sent = sentOrders(orders);
  if (sent.length === 0) return { value: "Never", note: "No order was sent yet" };
  const declined = sent.filter((order) => order.status === "DECLINED");
  return {
    value: `${declined.length} of ${sent.length} ${sent.length === 1 ? "order" : "orders"}`,
    note: declined.length === 0 ? "Never so far" : (declined[0].declineReason ?? "No reason given"),
  };
}

type TFactProps = {
  label: string;
  value: string;
  note: string;
  isLoading?: boolean;
  children?: React.ReactNode;
};

function Fact(props: TFactProps) {
  const { label, value, note, isLoading = false, children } = props;
  return (
    <Panel className="flex flex-col gap-1 p-4 sm:p-5">
      <span className="text-body-sm text-muted">{label}</span>
      {isLoading ? (
        <Skeleton className="h-9 w-24" />
      ) : (
        <span className="text-title-md font-semibold break-words tabular-nums sm:text-display-xl">
          {value}
        </span>
      )}
      <span className="text-body-sm text-muted">{isLoading ? "" : note}</span>
      {children}
    </Panel>
  );
}
