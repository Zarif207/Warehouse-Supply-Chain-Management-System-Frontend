import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSendRecall } from "../services/batches.service.hooks";
import type { TBatch, TRecallResult, TRecipient } from "../batches.types";

type TRecallCardProps = {
  batch: TBatch;
  recipients: TRecipient[];
};

// The recall goes to every shop that received the batch, and only after the batch is blocked.
export function RecallCard(props: TRecallCardProps) {
  const { batch, recipients } = props;
  const sendRecall = useSendRecall(batch.id);
  const [message, setMessage] = useState(
    `Please stop selling ${batch.product.name}, batch ${batch.batchNumber}, and keep it aside. Our staff will collect it and adjust your bill.`,
  );
  const [error, setError] = useState("");
  const [result, setResult] = useState<TRecallResult | null>(null);

  const noEmail = recipients.filter((item) => !item.shop.email).length;
  const withEmail = recipients.length - noEmail;
  const isBlocked = batch.status === "BLOCKED";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) {
      setError("Write the message the shops will read.");
      return;
    }
    setError("");
    sendRecall.mutate(message.trim(), {
      onSuccess: (data) => {
        setResult(data);
        toast.success("Recall sent", { description: `${data.emailed.length} shops emailed` });
      },
      onError: (failure) => toast.error(failure.message),
    });
  };

  return (
    <section
      aria-labelledby="recall-heading"
      className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6"
    >
      <h2 id="recall-heading" className="text-title-md">
        Recall email
      </h2>
      {!isBlocked ? (
        <p className="text-body-sm text-muted">
          Block the batch first. Then StockFlow lists every shop that received it and sends the
          email you check here.
        </p>
      ) : recipients.length === 0 ? (
        <p className="text-body-sm text-muted">No shop received this batch.</p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <p className="text-body-sm text-muted">
            To: {withEmail} {withEmail === 1 ? "shop" : "shops"}
            {noEmail > 0 && ` · ${noEmail} without an email`}
          </p>
          <div className="flex flex-col gap-1">
            <Label htmlFor="recall-message">Message</Label>
            <Textarea
              id="recall-message"
              value={message}
              rows={4}
              aria-invalid={error ? true : undefined}
              onChange={(event) => setMessage(event.target.value)}
            />
            <FieldError>{error}</FieldError>
          </div>
          <Button type="submit" className="w-fit" disabled={sendRecall.isPending}>
            Send recall to {withEmail} {withEmail === 1 ? "shop" : "shops"}
          </Button>
        </form>
      )}
      {result && (
        <div className="flex flex-col gap-1 text-body-sm" role="status">
          <span>Emailed: {result.emailed.map((shop) => shop.name).join(", ") || "nobody"}.</span>
          {result.callByPhone.length > 0 && (
            <span>
              Call:{" "}
              {result.callByPhone
                .map((shop) => `${shop.name} on ${shop.phone ?? "no phone saved"}`)
                .join(", ")}
              . Goods that come back go to quarantine first.
            </span>
          )}
        </div>
      )}
    </section>
  );
}
