"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  useCreateProduct,
  useDeactivateProduct,
  useProducts,
  useReactivateProduct,
  useUpdateProduct,
} from "../services/products.service.hooks";
import type { TProduct, TProductFormValues } from "../products.types";
import { DeactivateProductDialog } from "./DeactivateProductDialog";
import { ProductFormDialog } from "./ProductFormDialog";
import { ProductsSummary } from "./ProductsSummary";
import { ProductsTable } from "./ProductsTable";

type TProductsSectionProps = {
  // Only the owner can make a product inactive or active again.
  canChangeStatus: boolean;
};

// null: closed, "add": new product, otherwise the product being edited.
type TFormTarget = "add" | TProduct | null;

export function ProductsSection(props: TProductsSectionProps) {
  const { canChangeStatus } = props;
  const searchParams = useSearchParams();
  const { activeCompany } = useWorkspaceSession();
  const companySlug = activeCompany.slug;
  const [formTarget, setFormTarget] = useState<TFormTarget>(null);
  const [pendingInactive, setPendingInactive] = useState<TProduct | null>(null);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});

  const query = searchParams.get("q") ?? "";
  const status = searchParams.get("status") ?? "active";
  const stock = searchParams.get("stock") ?? "all";
  const productsQuery = useProducts({ query: useDeferredValue(query), status, stock });
  const editedProduct = formTarget !== null && formTarget !== "add" ? formTarget : null;
  const create = useCreateProduct();
  const update = useUpdateProduct(editedProduct?.id ?? "");
  const deactivate = useDeactivateProduct();
  const reactivate = useReactivateProduct();

  const products = productsQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = productsQuery.data?.pages[0]?.meta?.total ?? 0;

  const closeForm = () => {
    setFormTarget(null);
    setServerErrors({});
  };

  const handleSave = (values: TProductFormValues) => {
    const done = (message: string) => {
      toast.success(message, { description: values.name });
      closeForm();
    };
    const fail = (error: Error) => {
      const fields = toFieldErrors(error);
      if (Object.keys(fields).length > 0) setServerErrors(fields);
      else toast.error(error.message);
    };
    if (editedProduct) {
      update.mutate(values, { onSuccess: () => done("Product updated"), onError: fail });
    } else {
      create.mutate(values, { onSuccess: () => done("Product added"), onError: fail });
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {productsQuery.isSuccess && <ProductsSummary products={products} />}
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search products"
            placeholder="Search by name, SKU or barcode"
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

      {productsQuery.isSuccess && (
        <p className="text-body-sm text-muted" aria-live="polite">
          Showing {products.length} of {total} products
        </p>
      )}

      <div className="rounded-md border border-hairline bg-canvas">
        {productsQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
        {productsQuery.isError &&
          (isApiError(productsQuery.error) && productsQuery.error.kind === "forbidden" ? (
            <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
          ) : (
            <ErrorState
              message={productsQuery.error.message}
              onRetry={() => productsQuery.refetch()}
            />
          ))}
        {productsQuery.isSuccess &&
          (products.length === 0 ? (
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
              products={products}
              canChangeStatus={canChangeStatus}
              onEdit={setFormTarget}
              onMakeInactive={setPendingInactive}
              onMakeActive={(product) =>
                reactivate.mutate(product.id, {
                  onSuccess: () =>
                    toast.success("Product is active again", { description: product.name }),
                  onError: (error) => toast.error(error.message),
                })
              }
            />
          ))}
        {productsQuery.isSuccess && (
          <InfiniteScrollFooter
            shown={products.length}
            total={total}
            onLoadMore={() => {
              if (productsQuery.hasNextPage && !productsQuery.isFetchingNextPage) {
                void productsQuery.fetchNextPage();
              }
            }}
          />
        )}
      </div>

      <ProductFormDialog
        open={formTarget !== null}
        product={editedProduct}
        saving={create.isPending || update.isPending}
        serverErrors={serverErrors}
        onSave={handleSave}
        onClose={closeForm}
      />
      <DeactivateProductDialog
        product={pendingInactive}
        saving={deactivate.isPending}
        onCancel={() => setPendingInactive(null)}
        onConfirm={(product) =>
          deactivate.mutate(product.id, {
            onSuccess: () => {
              toast.success("Product is now inactive", { description: product.name });
              setPendingInactive(null);
            },
            onError: (error) => toast.error(error.message),
          })
        }
      />
    </div>
  );
}
