"use client";

import { FieldRow, TextField } from "@/components/form/FormField";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { todayInDhaka } from "@/lib/formatDate";
import type { TScopeWarehouse } from "@/modules/company/workspace-shell/warehouse-scope";
import type { TDiscount } from "../order-pad";

type TDeliveryDrawerProps = {
  isOpen: boolean;
  wanted: string;
  warehouseId: string;
  warehouses: TScopeWarehouse[];
  // Null for staff, who give no discount.
  discount: TDiscount | null;
  discountError: string;
  onWanted: (wanted: string) => void;
  onWarehouse: (warehouseId: string) => void;
  onDiscount: (discount: TDiscount) => void;
  onClose: () => void;
};

const discountKinds = [
  { value: "AMOUNT", label: "BDT" },
  { value: "PERCENT", label: "Percent" },
] as const;

export function DeliveryDrawer(props: TDeliveryDrawerProps) {
  const { isOpen, wanted, warehouseId, warehouses, discount, discountError } = props;
  const { onWanted, onWarehouse, onDiscount, onClose } = props;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="delivery">
      <Drawer.Page id="delivery" title={discount ? "Delivery and discount" : "Delivery"}>
        <Drawer.Body>
          <FieldRow>
            <div className="flex flex-col gap-2">
              <Label htmlFor="wanted-day" className="font-semibold text-ink">
                Bring it on
              </Label>
              <Input
                id="wanted-day"
                type="date"
                aria-label="Bring it on"
                value={wanted}
                min={todayInDhaka()}
                onChange={(event) => onWanted(event.target.value)}
              />
            </div>
            <ShowIf condition={warehouses.length > 1}>
              <div className="flex flex-col gap-2">
                <span className="text-body-sm font-semibold text-ink">From</span>
                <Select
                  aria-label="From warehouse"
                  value={warehouseId}
                  onChange={(event) => onWarehouse(event.target.value)}
                >
                  {warehouses.map((warehouse) => (
                    <option key={warehouse.id} value={warehouse.id}>
                      {warehouse.name} ({warehouse.code})
                    </option>
                  ))}
                </Select>
              </div>
            </ShowIf>
          </FieldRow>
          {discount ? (
            <div className="flex flex-col gap-3">
              <SegmentedControl
                label="Discount as"
                options={[...discountKinds]}
                value={discount.type}
                onChange={(type) => onDiscount({ ...discount, type })}
              />
              <TextField
                placeholder="0"
                label="Discount on the order"
                isOptional
                inputMode="decimal"
                value={discount.value}
                error={discountError}
                unit={discount.type === "AMOUNT" ? "BDT" : undefined}
                unitAfter={discount.type === "PERCENT" ? "%" : undefined}
                onChange={(value) => onDiscount({ ...discount, value: value.trim() })}
              />
            </div>
          ) : null}
        </Drawer.Body>
        <Drawer.Footer>
          <BaseButton onClick={onClose}>Done</BaseButton>
        </Drawer.Footer>
      </Drawer.Page>
    </Drawer>
  );
}
