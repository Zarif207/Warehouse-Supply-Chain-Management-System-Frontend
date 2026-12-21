import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatCount } from "@/lib/formatNumber";
import type { TProduct } from "../products.types";

type TDeactivateProductDialogProps = {
  product: TProduct | null;
  onCancel: () => void;
  onConfirm: (product: TProduct) => void;
  saving: boolean;
};

export function DeactivateProductDialog(props: TDeactivateProductDialogProps) {
  const { product, onCancel, onConfirm, saving } = props;

  return (
    <Dialog open={product !== null} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent>
        {product && (
          <>
            <DialogHeader>
              <DialogTitle>Make {product.name} inactive?</DialogTitle>
              <DialogDescription>
                It will no longer appear in new orders. Its old records stay.
              </DialogDescription>
            </DialogHeader>
            {product.stock.onHand > 0 && (
              <p
                role="alert"
                className="rounded-sm bg-error-soft p-3 text-body-sm text-error-strong"
              >
                This product is still in stock: {formatCount(product.stock.onHand)} pieces. The
                stock stays in your warehouses, but you cannot sell it until you make the product
                active again.
              </p>
            )}
            <DialogFooter>
              <Button variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
              <Button onClick={() => onConfirm(product)} disabled={saving}>
                Make inactive
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
