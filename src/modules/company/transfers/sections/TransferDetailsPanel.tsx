import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatBdt, formatCount } from "@/lib/formatNumber";
import {
  getDifferencePieces,
  getDifferenceValue,
  getGoodTotal,
  getSentTotal,
  transferStatusLabels,
} from "../transfers-calc";
import type { TTransfer, TTransferStatus } from "../transfers.types";
import { TransferStatusBadge } from "./TransferStatusBadge";

type TTransferDetailsPanelProps = {
  transfer: TTransfer;
  canManage: boolean;
  onSend: (transfer: TTransfer) => void;
  onCancel: (transfer: TTransfer) => void;
  onReceive: (transfer: TTransfer) => void;
};

export function TransferDetailsPanel(props: TTransferDetailsPanelProps) {
  const { transfer, canManage, onSend, onCancel, onReceive } = props;
  const sent = getSentTotal(transfer);
  const isDone = transfer.status === "received" || transfer.status === "received_with_difference";
  const differencePieces = getDifferencePieces(transfer);

  return (
    <section
      className="flex flex-col gap-5 rounded-md border border-hairline bg-canvas p-6"
      aria-label={`Transfer ${transfer.number}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-title-md">
              {transfer.number} · {transfer.lines.map((line) => line.productName).join(", ")}
            </h2>
            <TransferStatusBadge status={transfer.status} isSuggested={transfer.isSuggested} />
          </div>
          <p className="text-body-sm text-muted">
            Created by {transfer.createdBy}
            {transfer.receivedBy && ` · received by ${transfer.receivedBy}`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {transfer.status === "draft" && canManage && (
            <>
              <Button onClick={() => onSend(transfer)}>Mark as in transit</Button>
              <Button variant="secondary" onClick={() => onCancel(transfer)}>
                Cancel transfer
              </Button>
            </>
          )}
          {transfer.status === "in_transit" && (
            <Button onClick={() => onReceive(transfer)}>Receive goods</Button>
          )}
        </div>
      </div>

      <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <Place
          name={transfer.fromWarehouse}
          note={
            transfer.sentAt
              ? `${formatCount(sent)} sent · ${transfer.sentAt}`
              : `${formatCount(sent)} to send`
          }
        />
        <span className="flex items-center gap-2 text-body-sm text-muted sm:flex-col">
          <ArrowRight className="size-5" aria-hidden="true" />
          {transfer.vehicle || "Not sent yet"}
        </span>
        <Place
          name={transfer.toWarehouse}
          note={
            isDone
              ? `${formatCount(getGoodTotal(transfer))} received · ${transfer.receivedAt}`
              : "Waiting for the goods"
          }
        />
      </div>

      <Progress status={transfer.status} />

      <ul className="flex flex-col gap-2 text-body-sm">
        {transfer.lines.map((line) => (
          <li
            key={line.id}
            className="flex flex-col gap-1 rounded-md bg-surface-soft p-3 sm:flex-row sm:justify-between"
          >
            <span>
              <strong>{line.productName}</strong>
              {line.batch && <span className="text-muted"> · batch {line.batch}</span>}
            </span>
            <span className="text-muted tabular-nums">
              {formatCount(line.quantity)} sent
              {isDone &&
                ` · ${line.good} good${line.shelf ? ` on ${line.shelf}` : ""}, ${line.damaged} damaged, ${line.missing} missing`}
            </span>
          </li>
        ))}
      </ul>

      {transfer.status === "in_transit" && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          These pieces belong to neither warehouse until they are received.
        </p>
      )}
      {differencePieces > 0 && isDone && (
        <p className="rounded-md border border-hairline bg-surface-soft p-4 text-body-sm">
          <strong>
            {formatCount(sent)} left, {formatCount(getGoodTotal(transfer))} arrived.
          </strong>{" "}
          {formatCount(differencePieces)} {differencePieces === 1 ? "piece" : "pieces"} (
          {formatBdt(getDifferenceValue(transfer))}) stay in the difference report. Both managers
          can see it and the owner was notified.
        </p>
      )}
    </section>
  );
}

type TPlaceProps = { name: string; note: string };

function Place(props: TPlaceProps) {
  const { name, note } = props;

  return (
    <div className="flex flex-col rounded-md border border-hairline p-4">
      <span className="text-title-sm">{name}</span>
      <span className="text-body-sm text-muted">{note}</span>
    </div>
  );
}

type TProgressProps = { status: TTransferStatus };

function Progress(props: TProgressProps) {
  const { status } = props;
  const steps: TTransferStatus[] =
    status === "cancelled"
      ? ["draft", "cancelled"]
      : ["draft", "in_transit", status === "received_with_difference" ? status : "received"];
  const reached = steps.indexOf(status);

  return (
    <ol className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Transfer progress">
      {steps.map((step, index) => (
        <li
          key={step}
          aria-current={index === reached ? "step" : undefined}
          className={cn(
            "flex items-center gap-2 text-body-sm",
            index <= reached ? "text-ink" : "text-muted",
          )}
        >
          <span
            className={cn(
              "flex size-5 items-center justify-center rounded-full border",
              index <= reached ? "border-primary bg-primary text-on-primary" : "border-hairline",
            )}
            aria-hidden="true"
          >
            {index < reached && <Check className="size-3" />}
          </span>
          {transferStatusLabels[step]}
        </li>
      ))}
    </ol>
  );
}
