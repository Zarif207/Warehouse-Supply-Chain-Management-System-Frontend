import { ProductTile } from "@/components/art/ProductTile";
import { TruckMark } from "@/components/art/TruckMark";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { getDifferencePieces, getGoodTotal, getSentTotal, isDone } from "../transfers-calc";
import type { TTransfer } from "../transfers.types";
import { TransferStatusBadge } from "./TransferStatusBadge";
export function TransferDetailsPanel({
  transfer,
  canManage,
  busy,
  onSend,
  onCancel,
  onReceive,
}: {
  transfer: TTransfer;
  canManage: boolean;
  busy: boolean;
  onSend: (t: TTransfer) => void;
  onCancel: (t: TTransfer) => void;
  onReceive: (t: TTransfer) => void;
}) {
  const done = isDone(transfer);
  return (
    <section
      className="@container flex flex-col gap-4 rounded-md p-3 shadow-card"
      aria-label={`Transfer ${transfer.transferNumber}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-semibold">{transfer.transferNumber}</p>
          <p className="text-caption-sm text-muted">
            {getSentTotal(transfer)} pieces, {transfer.items.length} products
          </p>
        </div>
        <TransferStatusBadge
          status={transfer.status}
          isSuggested={transfer.source === "SUGGESTION"}
        />
      </div>
      <div>
        <TruckMark
          first="fill-primary"
          second="fill-ink"
          wheel="stroke-ink"
          className={cn(
            "w-20",
            transfer.status === "IN_TRANSIT" ? "mx-auto" : done ? "ml-auto" : "",
          )}
        />
        <div className="road h-3 rounded-full" />
        <div className="flex justify-between gap-2 text-body-sm font-semibold">
          <span>{transfer.fromWarehouse.name}</span>
          <span>{transfer.toWarehouse.name}</span>
        </div>
      </div>
      <ul className="grid gap-2 @sm:grid-cols-2">
        {transfer.items.map((item) => (
          <li key={item.id} className="flex items-center gap-2 rounded-md p-2 shadow-card">
            <ProductTile name={item.product.name} className="size-10" />
            <div className="flex-1">
              <p className="text-caption-sm font-semibold">{item.product.name}</p>
              {item.batch ? (
                <p className="text-caption-sm text-muted">{item.batch.batchNumber}</p>
              ) : null}
            </div>
            <div className="text-right text-body-sm font-semibold">
              {formatCount(item.quantitySent)}
              {done ? (
                <p className="text-caption-sm text-muted">{item.quantityReceivedGood ?? 0} good</p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      {done ? (
        <p className="text-body-sm">
          {getGoodTotal(transfer)} received, {getDifferencePieces(transfer)} damaged or missing (
          {formatMoney(transfer.differenceValue)})
        </p>
      ) : null}
      <p className="text-caption-sm text-muted">
        Created by {transfer.createdBy.name}
        {transfer.sentBy ? `, sent by ${transfer.sentBy.name}` : ""}
        {transfer.receivedBy ? `, received by ${transfer.receivedBy.name}` : ""}
      </p>
      <div className="mt-auto flex flex-wrap justify-end gap-2">
        {transfer.status === "IN_TRANSIT" ? (
          <BaseButton onClick={() => onReceive(transfer)}>Receive goods</BaseButton>
        ) : transfer.status === "DRAFT" && canManage ? (
          <>
            <BaseButton variant="secondary" disabled={busy} onClick={() => onCancel(transfer)}>
              Cancel transfer
            </BaseButton>
            <BaseButton disabled={busy} onClick={() => onSend(transfer)}>
              Send it
            </BaseButton>
          </>
        ) : null}
      </div>
    </section>
  );
}
