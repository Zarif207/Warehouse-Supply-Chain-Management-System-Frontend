import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCount } from "@/lib/formatNumber";

// Sample numbers from docs/design Home. Real numbers come from the dashboard.
const salesActivity = [
  { value: 228, label: "To be packed" },
  { value: 6, label: "To be shipped" },
  { value: 10, label: "To be delivered" },
  { value: 474, label: "To be paid" },
];

const productDetails = [
  { value: 7, label: "Low stock items" },
  { value: 39, label: "All categories" },
  { value: 214, label: "All items" },
  { value: 12, label: "Expiring in 30 days" },
];

const topSelling = [
  { name: "Mango juice", amount: "231 cs" },
  { name: "Rice 5kg", amount: "2,940" },
  { name: "Green tea", amount: "412" },
];

export function DashboardPreviewSection() {
  return (
    <section
      id="features"
      aria-labelledby="preview-heading"
      className="scroll-mt-20 bg-surface-soft"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-caption text-primary-active">Engineered for growth</p>
          <h2 id="preview-heading" className="text-display-lg">
            Meet the warehouse software that keeps up with you
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Sales activity</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 pt-6 sm:grid-cols-4">
              {salesActivity.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="text-display-lg">{formatCount(item.value)}</span>
                  <span className="text-body-sm text-muted">{item.label}</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Inventory summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 pt-6">
              <p className="flex items-baseline justify-between gap-2">
                <span className="text-body-sm text-muted">Quantity in hand</span>
                <strong className="text-title-md">{formatCount(13215)}</strong>
              </p>
              <p className="flex items-baseline justify-between gap-2">
                <span className="text-body-sm text-muted">To be received</span>
                <strong className="text-title-md">{formatCount(168)}</strong>
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Product details</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 pt-6">
              {productDetails.map((item) => (
                <p key={item.label} className="flex items-baseline justify-between gap-2">
                  <span className="text-body-sm text-muted">{item.label}</span>
                  <strong className="text-title-md">{item.value}</strong>
                </p>
              ))}
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Top selling items</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 pt-6">
              {topSelling.map((item) => (
                <p key={item.name} className="flex items-baseline justify-between gap-2">
                  <span className="text-body-md">{item.name}</span>
                  <strong className="text-title-md">{item.amount}</strong>
                </p>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
