"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { getStockLevel } from "../product-stock";
import type { TProduct, TProductFormValues } from "../products.types";
import { DeactivateProductDialog } from "./DeactivateProductDialog";
import { ProductFormDialog } from "./ProductFormDialog";
import { ProductsTable } from "./ProductsTable";

type TProductsSectionProps = {
  initialProducts: TProduct[];
  // Only the owner can make a product inactive or active again.
  canChangeStatus: boolean;
};

// null: closed, "add": new product, otherwise the product being edited.
type TFormTarget = "add" | TProduct | null;

export function ProductsSection(props: TProductsSectionProps) {
  const { initialProducts, canChangeStatus } = props;
  const searchParams = useSearchParams();
  const [products, setProducts] = useState(initialProducts);
  const [formTarget, setFormTarget] = useState<TFormTarget>(null);
  const [pendingInactive, setPendingInactive] = useState<TProduct | null>(null);

  const query = searchParams.get("q") ?? "";
  const status = searchParams.get("status") ?? "active";
  const stock = searchParams.get("stock") ?? "all";
  const visible = filterProducts(products, { query, status, stock });
  const { count, showMore } = useVisibleCount(searchParams.toString());

  const editedProduct = formTarget !== null && formTarget !== "add" ? formTarget : null;
  const otherCodes = products
    .filter((product) => product.id !== editedProduct?.id)
    .map((product) => product.code);

  const handleSave = (values: TProductFormValues) => {
    if (editedProduct) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editedProduct.id ? { ...product, ...values } : product,
        ),
      );
    } else {
      const code = values.code || nextCode(products);
      const created: TProduct = {
        ...values,
        code,
        id: `p-${Date.now()}`,
        onHand: 0,
        reserved: 0,
        status: "active",
      };
      setProducts((current) => [created, ...current]);
    }
    toast.success(editedProduct ? "Product updated" : "Product added", {
      description: values.name,
    });
    setFormTarget(null);
  };

  const setStatus = (product: TProduct, next: TProduct["status"]) => {
    setProducts((current) =>
      current.map((item) => (item.id === product.id ? { ...item, status: next } : item)),
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search products"
            placeholder="Search by name or code"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="xl:w-44">
          <Select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => setUrlParam("status", event.target.value, "active")}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="all">All products</option>
          </Select>
        </div>
        <div className="xl:w-44">
          <Select
            aria-label="Filter by stock"
            value={stock}
            onChange={(event) => setUrlParam("stock", event.target.value, "all")}
          >
            <option value="all">All stock</option>
            <option value="low">Low stock</option>
            <option value="out">Out of stock</option>
          </Select>
        </div>
        <Button onClick={() => setFormTarget("add")}>
          <Plus aria-hidden="true" />
          Add product
        </Button>
      </div>

      <p className="text-body-sm text-muted" aria-live="polite">
        Showing {visible.length} of {products.length} products
      </p>

      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No products match your filters"
            description="Try a different search or clear the filters."
            action={
              <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <ProductsTable
            products={visible.slice(0, count)}
            canChangeStatus={canChangeStatus}
            onEdit={setFormTarget}
            onMakeInactive={setPendingInactive}
            onMakeActive={(product) => {
              setStatus(product, "active");
              toast.success("Product is active again", { description: product.name });
            }}
          />
        )}
        <InfiniteScrollFooter
          shown={Math.min(count, visible.length)}
          total={visible.length}
          onLoadMore={showMore}
        />
      </div>

      <ProductFormDialog
        open={formTarget !== null}
        product={editedProduct}
        existingCodes={otherCodes}
        onSave={handleSave}
        onClose={() => setFormTarget(null)}
      />
      <DeactivateProductDialog
        product={pendingInactive}
        onCancel={() => setPendingInactive(null)}
        onConfirm={(product) => {
          setStatus(product, "inactive");
          toast.success("Product is now inactive", { description: product.name });
          setPendingInactive(null);
        }}
      />
    </div>
  );
}

type TFilters = {
  query: string;
  status: string;
  stock: string;
};

function filterProducts(products: TProduct[], filters: TFilters) {
  const { query, status, stock } = filters;
  const needle = query.trim().toLowerCase();

  return products.filter((product) => {
    if (status !== "all" && product.status !== status) return false;
    if (stock === "low" && getStockLevel(product) !== "low") return false;
    if (stock === "out" && getStockLevel(product) !== "out") return false;
    if (!needle) return true;
    return (
      product.name.toLowerCase().includes(needle) || product.code.toLowerCase().includes(needle)
    );
  });
}

// Demo only: the backend will give the product a code when the user leaves it empty.
function nextCode(products: TProduct[]) {
  const numbers = products
    .map((product) => /^SF-(\d+)$/.exec(product.code))
    .filter((match): match is RegExpExecArray => match !== null)
    .map((match) => Number(match[1]));
  return `SF-${Math.max(1000, ...numbers) + 1}`;
}
