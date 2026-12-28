"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { SearchField } from "@/components/data-table/SearchField";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { toneOf } from "@/lib/packArt";
import { useSupplierChoices } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";

type TSupplierDrawerProps = {
  isOpen: boolean;
  chosenId: string;
  hasLines: boolean;
  onClose: () => void;
  onChoose: (supplierId: string) => void;
};

export function SupplierDrawer(props: TSupplierDrawerProps) {
  const { isOpen, chosenId, hasLines, onClose, onChoose } = props;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} initialPageId="suppliers">
      <Drawer.Page
        id="suppliers"
        title="Choose a supplier"
        description={hasLines ? "Another supplier starts an empty order" : "Who sells the goods?"}
      >
        <SupplierList chosenId={chosenId} onChoose={onChoose} />
      </Drawer.Page>
    </Drawer>
  );
}

function SupplierList(props: Pick<TSupplierDrawerProps, "chosenId" | "onChoose">) {
  const { chosenId, onChoose } = props;
  const { activeCompany } = useWorkspaceSession();
  const suppliers = useSupplierChoices();
  const [term, setTerm] = useState("");
  const needle = term.toLowerCase();
  const rows = (suppliers.data ?? []).filter(
    (supplier) => supplier.isActive && supplier.name.toLowerCase().includes(needle),
  );

  return (
    <Drawer.Body>
      <SearchField value={term} onSearch={setTerm} placeholder="Search a supplier" />
      {suppliers.error ? (
        <ErrorState error={suppliers.error} onRetry={() => suppliers.refetch()} />
      ) : (
        <CustomSuspense isLoading={suppliers.isPending} fallback={<ListSkeleton />}>
          <NoResultFoundWrapper
            data={rows}
            fallback={
              <EmptyState
                title={needle ? "Nothing matches" : "No suppliers yet"}
                description={needle ? "Try another word." : "Add the first one to order goods."}
                action={
                  <BaseButton asChild variant="secondary">
                    <Link href={`/workspace/${activeCompany.slug}/suppliers`}>Open suppliers</Link>
                  </BaseButton>
                }
              />
            }
          >
            <ul className="flex flex-col gap-2">
              {rows.map((supplier) => (
                <li key={supplier.id}>
                  <button
                    type="button"
                    aria-pressed={supplier.id === chosenId}
                    onClick={() => onChoose(supplier.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3 rounded-md p-4 text-left shadow-card",
                      supplier.id === chosenId
                        ? "bg-primary-soft text-primary-text"
                        : "bg-canvas hover:bg-surface-soft",
                    )}
                  >
                    <Avatar
                      name={supplier.name}
                      className={cn(toneOf(supplier.name).ground, toneOf(supplier.name).art)}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-title-sm font-semibold">
                        {supplier.name}
                      </span>
                      <span className="block text-body-sm text-muted">
                        {supplier.phone ?? "No phone"}
                      </span>
                    </span>
                    <ShowIf condition={supplier.id === chosenId}>
                      <Check className="size-5 shrink-0" aria-hidden="true" />
                    </ShowIf>
                  </button>
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </Drawer.Body>
  );
}

function ListSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-busy="true" aria-label="Loading suppliers">
      <Skeleton className="h-18 rounded-md" />
      <Skeleton className="h-18 rounded-md" />
      <Skeleton className="h-18 rounded-md" />
    </div>
  );
}
