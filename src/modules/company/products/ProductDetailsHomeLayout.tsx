import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Link } from "@/components/navigation/Link";
import { Skeleton } from "@/components/ui/skeleton";
import {
  demoDailySales,
  demoIncoming,
  demoMovements,
  demoQuarantineRows,
  demoStockRows,
  inventoryToday,
} from "@/modules/company/inventory/inventory.demo";
import { demoProducts } from "./products.demo";
import { ProductDetailsSection } from "./sections/ProductDetailsSection";

type TProductDetailsHomeLayoutProps = {
  params: Promise<{ companySlug: string; productId: string }>;
};

export function ProductDetailsHomeLayout(props: TProductDetailsHomeLayoutProps) {
  const { params } = props;

  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <DetailsContent params={params} />
    </Suspense>
  );
}

async function DetailsContent(props: TProductDetailsHomeLayoutProps) {
  const { params } = props;
  const { companySlug, productId } = await params;
  const product = demoProducts.find((item) => item.id === productId);
  if (!product) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`/workspace/${companySlug}/products`}
        className="flex w-fit items-center gap-1 text-body-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Products
      </Link>
      <ProductDetailsSection
        initialProduct={product}
        companySlug={companySlug}
        otherCodes={demoProducts.filter((item) => item.id !== product.id).map((item) => item.code)}
        stockRows={demoStockRows.filter((row) => row.productId === product.id)}
        quarantineRows={demoQuarantineRows.filter((row) => row.productId === product.id)}
        movements={demoMovements.filter((movement) => movement.productId === product.id)}
        incoming={demoIncoming[product.id] ?? null}
        dailySales={demoDailySales[product.id] ?? 0}
        today={inventoryToday}
      />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      <Skeleton className="h-6 w-32" />
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
