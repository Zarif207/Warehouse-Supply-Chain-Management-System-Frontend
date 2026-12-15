import { MoreHorizontal } from "lucide-react";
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
import { formatBdt, formatCount } from "@/lib/formatNumber";
import { getStockLevel } from "../product-stock";
import type { TProduct } from "../products.types";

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
          <TableHead>Batches</TableHead>
          <TableHead className="text-right">Per carton</TableHead>
          <TableHead className="text-right">Buying price</TableHead>
          <TableHead className="text-right">Selling price</TableHead>
          <TableHead className="text-right">On hand</TableHead>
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
  const isActive = product.status === "active";
  const level = getStockLevel(product);

  return (
    <TableRow>
      <TableCell>
        <div className="flex flex-col">
          <span className="text-title-sm">{product.name}</span>
          <span className="text-body-sm text-muted">{product.code}</span>
        </div>
      </TableCell>
      <TableCell className="text-muted">
        {product.tracksBatches ? "Tracked" : "Not tracked"}
      </TableCell>
      <TableCell className="text-right tabular-nums">
        {formatCount(product.piecesPerCarton)}
      </TableCell>
      <TableCell className="text-right tabular-nums whitespace-nowrap">
        {formatBdt(product.buyingPrice)}
      </TableCell>
      <TableCell className="text-right tabular-nums whitespace-nowrap">
        {formatBdt(product.sellingPrice)}
      </TableCell>
      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-2">
          {level !== "ok" && (
            <Badge variant="error">{level === "out" ? "Out of stock" : "Low stock"}</Badge>
          )}
          <span className="tabular-nums">{formatCount(product.onHand)}</span>
        </div>
      </TableCell>
      <TableCell>
        <Badge variant={isActive ? "neutral" : "outline"}>{isActive ? "Active" : "Inactive"}</Badge>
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
