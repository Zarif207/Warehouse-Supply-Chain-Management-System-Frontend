import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMoney } from "@/lib/money";
import type { TPublicPlan } from "@/modules/shared/plans/plans.types";

type TCompareSectionProps = {
  plans: TPublicPlan[];
};

// Rows follow docs/design Pricing, "Compare every plan".
const featureRows: { label: string; starter: string; business: string }[] = [
  { label: "Purchase orders, receiving and quality check", starter: "Yes", business: "Yes" },
  { label: "Batches, expiry and recall", starter: "Yes", business: "Yes" },
  { label: "Sales orders, reservation and delivery code", starter: "Yes", business: "Yes" },
  { label: "Shop payments and dues", starter: "Yes", business: "Yes" },
  { label: "Barcode scanning by phone, offline too", starter: "Yes", business: "Yes" },
  { label: "Transfers between warehouses", starter: "Yes", business: "Yes" },
  {
    label: "AI assistant, typed questions a day",
    starter: "A daily limit",
    business: "A daily limit",
  },
  { label: "Help and problem reports", starter: "Yes", business: "Yes" },
];

export function CompareSection(props: TCompareSectionProps) {
  const { plans } = props;
  const [starter, business] = plans;

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="scroll-mt-20 border-t border-hairline"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 id="compare-heading" className="text-display-lg">
          Compare every plan
        </h2>
        <div className="mt-10 overflow-x-auto rounded-md border border-hairline">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Feature</TableHead>
                <TableHead>{starter.name}</TableHead>
                <TableHead>{business.name}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Price a month</TableCell>
                <TableCell>{formatMoney(starter.monthlyPrice)}</TableCell>
                <TableCell>{formatMoney(business.monthlyPrice)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Warehouses</TableCell>
                <TableCell>{starter.maxWarehouses}</TableCell>
                <TableCell>{business.maxWarehouses}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Users (suppliers are free)</TableCell>
                <TableCell>{starter.maxUsers}</TableCell>
                <TableCell>{business.maxUsers}</TableCell>
              </TableRow>
              {featureRows.map((row) => (
                <TableRow key={row.label}>
                  <TableCell>{row.label}</TableCell>
                  <TableCell>{row.starter}</TableCell>
                  <TableCell>{row.business}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
