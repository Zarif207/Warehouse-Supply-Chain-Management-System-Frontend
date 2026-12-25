"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Input } from "@/components/ui/input";
import { products, type TProduct } from "../../demo.data";
import { TextField } from "../../kit/FormField";
import { Initials, RowsSkeleton } from "../../kit/Rows";
import { useDemoLoading } from "../../useDemoLoading";

export function AddProductButton() {
  return (
    <Drawer>
      <Trigger />
      <Drawer.Page id="products" title="Add a product" description="Pick one from your catalog">
        <ProductList />
      </Drawer.Page>
      <Drawer.Page id="quantity" title="How much is there?">
        <Quantity />
      </Drawer.Page>
    </Drawer>
  );
}

function Trigger() {
  const { open } = useDrawerSelector();
  return (
    <BaseButton variant="soft" onClick={() => open("products")}>
      <Plus aria-hidden="true" />
      Add a product
    </BaseButton>
  );
}

function ProductList() {
  const isLoading = useDemoLoading();
  const { goTo } = useDrawerSelector();
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const rows = products.filter((product) =>
    `${product.name} ${product.sku}`.toLowerCase().includes(term),
  );

  return (
    <Drawer.Body>
      <Input
        type="search"
        aria-label="Search name or SKU"
        placeholder="Search name or SKU"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="shrink-0"
      />
      <CustomSuspense isLoading={isLoading} fallback={<RowsSkeleton rows={6} />}>
        <NoResultFoundWrapper data={rows} title="No product matches">
          <ul className="-mx-2 flex flex-col">
            {rows.map((product) => (
              <li key={product.sku}>
                <button
                  type="button"
                  onClick={() => goTo("quantity", product)}
                  className="flex min-h-18 w-full items-center gap-4 rounded-sm px-2 text-left hover:bg-surface-soft"
                >
                  <Initials name={product.name} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-title-sm">{product.name}</span>
                    <span className="text-body-sm text-muted">{product.sku}</span>
                  </span>
                  <span className="text-body-md tabular-nums">{product.price}</span>
                </button>
              </li>
            ))}
          </ul>
        </NoResultFoundWrapper>
      </CustomSuspense>
    </Drawer.Body>
  );
}

function Quantity() {
  const { close, getPayload } = useDrawerSelector();
  const product = getPayload("quantity") as TProduct;

  return (
    <>
      <Drawer.Body>
        <p className="flex items-center gap-4">
          <Initials name={product.name} />
          <span className="flex flex-col">
            <span className="text-title-md">{product.name}</span>
            <span className="text-body-sm text-muted">{product.sku}</span>
          </span>
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Cartons" inputMode="numeric" defaultValue="3" />
          <TextField label="And pieces" inputMode="numeric" defaultValue="18" />
        </div>
        <TextField
          label="Cost of one piece (BDT)"
          inputMode="decimal"
          defaultValue={product.price.slice(4)}
        />
        <TextField label="Shelf" defaultValue="A-02-01" />
      </Drawer.Body>
      <Drawer.Footer>
        <BaseButton variant="soft" onClick={close}>
          Cancel
        </BaseButton>
        <BaseButton
          onClick={() => {
            close();
            toast.success(`${product.name} added`);
          }}
        >
          Add product
        </BaseButton>
      </Drawer.Footer>
    </>
  );
}
