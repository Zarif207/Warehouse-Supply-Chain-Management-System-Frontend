import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toFieldErrors } from "@/lib/apiError";
import { creditTermsSchema } from "@/schemas/shops/credit-terms.update.schema";
import { useUpdateCreditTerms } from "../services/shops.service.hooks";
import type { TShop } from "../shops.types";

type TCreditTermsDialogProps = {
  // The shop whose terms change, or null when the dialog is closed.
  shop: TShop | null;
  onClose: () => void;
};

// Only the owner and managers open this. The other shop details have no update endpoint.
export function CreditTermsDialog(props: TCreditTermsDialogProps) {
  const { shop, onClose } = props;

  return (
    <Dialog open={shop !== null} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Change credit limit</DialogTitle>
          <DialogDescription>
            {shop?.name}: the most it may owe, and how many days it has to pay after delivery.
          </DialogDescription>
        </DialogHeader>
        {shop && <CreditTermsForm shop={shop} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

type TDraft = { creditLimit: string; paymentTermsDays: string };

// The form lives inside the dialog content, so it starts fresh every time the dialog opens.
function CreditTermsForm(props: { shop: TShop; onClose: () => void }) {
  const { shop, onClose } = props;
  const update = useUpdateCreditTerms(shop.id);
  const [draft, setDraft] = useState<TDraft>({
    creditLimit: shop.creditLimit,
    paymentTermsDays: String(shop.paymentTermsDays),
  });
  const [errors, setErrors] = useState<Partial<Record<keyof TDraft, string>>>({});

  const setField = (field: keyof TDraft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = creditTermsSchema.safeParse(draft);
    if (!result.success) {
      const fields = z.flattenError(result.error).fieldErrors;
      setErrors({
        creditLimit: fields.creditLimit?.[0],
        paymentTermsDays: fields.paymentTermsDays?.[0],
      });
      return;
    }
    update.mutate(result.data, {
      onSuccess: () => {
        toast.success("Credit limit changed", { description: shop.name });
        onClose();
      },
      onError: (error) => {
        const fields = toFieldErrors(error);
        if (Object.keys(fields).length > 0) setErrors(fields);
        else toast.error(error.message);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          idPrefix="credit"
          name="creditLimit"
          type="number"
          label="Credit limit (BDT)"
          value={draft.creditLimit}
          error={errors.creditLimit}
          onChange={setField}
        />
        <TextField
          idPrefix="credit"
          name="paymentTermsDays"
          type="number"
          label="Payment days after delivery"
          value={draft.paymentTermsDays}
          error={errors.paymentTermsDays}
          onChange={setField}
        />
      </div>
      <DialogFooter>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={update.isPending}>
          Save changes
        </Button>
      </DialogFooter>
    </form>
  );
}
