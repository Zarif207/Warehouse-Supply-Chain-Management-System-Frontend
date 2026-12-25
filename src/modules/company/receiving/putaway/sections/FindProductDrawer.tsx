import { FormError } from "@/components/form/FormField";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { isSameCode } from "../putaway-calc";
import type { TPutawayTask } from "../putaway.types";
import { useFindProducts } from "../services/putaway.service.hooks";
import { CodeEntry } from "./CodeEntry";

type TFindProductDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  tasks: TPutawayTask[];
  onFound: (task: TPutawayTask, code: string) => void;
};

// Scan any product in the receiving area to open its row.
export function FindProductDrawer(props: TFindProductDrawerProps) {
  const { isOpen, onClose, tasks, onFound } = props;
  const findProducts = useFindProducts();
  const isMissing =
    findProducts.data !== undefined &&
    !findProducts.data.some((product) => tasks.some((task) => task.product.id === product.id));

  const look = (code: string) => {
    findProducts.mutate(code, {
      onSuccess: (products) => {
        // The exact barcode or code wins over a name that only contains the text.
        const exact = products.find(
          (product) => isSameCode(code, product.barcode) || isSameCode(code, product.sku),
        );
        const task = tasks.find((row) => row.product.id === exact?.id);
        const near = tasks.find((row) => products.some((product) => product.id === row.product.id));
        if (task) onFound(task, code);
        else if (near) onFound(near, "");
      },
    });
  };

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          findProducts.reset();
          onClose();
        }
      }}
      initialPageId="find"
    >
      <Drawer.Page id="find" title="Scan a product" description="StockFlow shows the shelf for it">
        <Drawer.Body>
          <CodeEntry
            label="Barcode or product code"
            placeholder="Scan or type the code"
            isLoading={findProducts.isPending}
            error={isMissing ? "Nothing with this code is waiting." : undefined}
            onCode={look}
          />
          <FormError message={findProducts.error?.message ?? ""} />
        </Drawer.Body>
      </Drawer.Page>
    </Drawer>
  );
}
