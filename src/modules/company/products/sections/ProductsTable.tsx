"use client";

import { MoreHorizontal } from "lucide-react";
import { useParams } from "next/navigation";
import { Link } from "@/components/navigation/Link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCount } from "@/lib/formatNumber";
import { getStockLevel, type TStockLevel } from "../product-stock";
import type { TProduct } from "../products.types";

const stockLabels: Record<TStockLevel, string> = {
  ok: "In stock",
  low: "Low stock",
  out: "Out of stock",
};

type TProductsTableProps = {
  products: TProduct[];
  canChangeStatus: boolean;
  onEdit: (product: TProduct) => void;
  onMakeInactive: (product: TProduct) => void;
  onMakeActive: (product: TProduct) => void;
};

export function ProductsTable(props: TProductsTableProps) {
  const { products, canChangeStatus, onEdit, onMakeInactive, onMakeActive } = props;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead className="text-right">On hand</TableHead>
          <TableHead className="text-right">Reserved</TableHead>
          <TableHead className="text-right">Available</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            canChangeStatus={canChangeStatus}
            onEdit={onEdit}
            onMakeInactive={onMakeInactive}
            onMakeActive={onMakeActive}
          />
        ))}
      </TableBody>
    </Table>
  );
}

type TProductRowProps = Omit<TProductsTableProps, "products"> & {
  product: TProduct;
};

function ProductRow(props: TProductRowProps) {
  const { product, canChangeStatus, onEdit, onMakeInactive, onMakeActive } = props;
  const { companySlug } = useParams<{ companySlug: string }>();
  const isActive = product.isActive;
  const level = getStockLevel(product);

  return (
    <TableRow>
      <TableCell>
        <div className="flex flex-col">
          <Link
            href={`/workspace/${companySlug}/products/${product.id}`}
            className="text-title-sm hover:underline"
          >
            {product.name}
          </Link>
          <span className="text-body-sm text-muted">
            {product.sku} · carton of {formatCount(product.cartonSize)}
          </span>
        </div>
      </TableCell>
      <TableCell className="text-right tabular-nums">{formatCount(product.stock.onHand)}</TableCell>
      <TableCell className="text-right tabular-nums">
        {formatCount(product.stock.reserved)}
      </TableCell>
      <TableCell className="text-right tabular-nums">
        {formatCount(product.stock.available)}
      </TableCell>
      <TableCell>
        {!isActive ? (
          <Badge variant="outline">Inactive</Badge>
        ) : (
          <Badge variant={level === "ok" ? "neutral" : "error"}>{stockLabels[level]}</Badge>
        )}
      </TableCell>
      <TableCell className="text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="icon" size="icon" aria-label={`Actions for ${product.name}`}>
              <MoreHorizontal aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => onEdit(product)}>Edit product</DropdownMenuItem>
            {canChangeStatus && isActive && (
              <DropdownMenuItem onSelect={() => onMakeInactive(product)}>
                Make inactive
              </DropdownMenuItem>
            )}
            {canChangeStatus && !isActive && (
              <DropdownMenuItem onSelect={() => onMakeActive(product)}>
                Make active
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
