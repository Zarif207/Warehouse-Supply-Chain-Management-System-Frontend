import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type TProductActiveDialogProps = {
  open: boolean;
  productName: string;
  // True when the product is active now and the owner is about to deactivate it.
  isDeactivating: boolean;
  isSaving: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

// Deactivating is the owner's decision (CAT-8): the product leaves new orders, old records stay.
export function ProductActiveDialog(props: TProductActiveDialogProps) {
  const { open, productName, isDeactivating, isSaving, onConfirm, onClose } = props;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isDeactivating ? `Deactivate ${productName}?` : `Reactivate ${productName}?`}
          </DialogTitle>
          <DialogDescription>
            {isDeactivating
              ? "It will no longer show up when you make a new order. Old orders, invoices and stock records stay as they are. You can turn it on again at any time."
              : "It will show up again when you make a new order."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <BaseButton variant="secondary" onClick={onClose}>
            Cancel
          </BaseButton>
          <BaseButton isLoading={isSaving} onClick={onConfirm}>
            {isDeactivating ? "Deactivate" : "Reactivate"}
          </BaseButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
