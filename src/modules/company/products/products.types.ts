import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Shape of `GET /products` and `GET /products/{id}`.
const stockSchema = z.object({
  // Good pieces across the warehouses the user can see.
  onHand: z.number(),
  // Good pieces promised to open sales orders.
  reserved: z.number(),
  available: z.number(),
  // Damaged or returned pieces held back; they cannot be sold.
  quarantined: z.number(),
});

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  // The system makes one when the user leaves it empty (DM-43).
  sku: z.string(),
  barcode: z.string().nullable(),
  category: refSchema.nullable(),
  mainSupplier: refSchema.nullable(),
  cartonSize: z.number(),
  cartonLabel: z.string().nullable(),
  // BDT per piece. Staff and sales reps do not get the buying price.
  buyingPrice: moneySchema.nullish(),
  // BDT per piece. The selling price already includes VAT.
  sellingPrice: moneySchema,
  tracksBatch: z.boolean(),
  // Low stock starts at this many free pieces or fewer. Null: never warn.
  reorderPoint: z.number().nullable(),
  imagePath: z.string().nullable(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  stock: stockSchema,
});
export type TProduct = z.infer<typeof productSchema>;

// `GET /products/{id}` adds a description and the stock of each warehouse.
export const productDetailSchema = productSchema.extend({
  description: z.string().nullable(),
  stockByWarehouse: z.array(
    stockSchema.extend({
      warehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }),
    }),
  ),
});
export type TProductDetail = z.infer<typeof productDetailSchema>;

export const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  productCount: z.number(),
});
export type TCategory = z.infer<typeof categorySchema>;

export type TProductFilters = {
  query: string;
  // "active", "inactive" or "all".
  status: string;
  // "all", "low" or "out".
  stock: string;
};

// What the add and edit form collects. Money is a decimal string such as "52.00".
export type TProductFormValues = {
  name: string;
  // Empty asks the server to make one.
  sku: string;
  barcode: string;
  categoryId: string;
  mainSupplierId: string;
  cartonSize: number;
  buyingPrice: string;
  sellingPrice: string;
  tracksBatch: boolean;
  reorderPoint: number;
};

// The fields of "Add a product", as typed.
export type TNewProductValues = {
  name: string;
  // Empty asks the server to make one.
  sku: string;
  cartonSize: string;
  buyingPrice: string;
  sellingPrice: string;
  categoryId: string;
  mainSupplierId: string;
  barcode: string;
  reorderPoint: string;
  tracksBatch: boolean;
};
