import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const roles = [
  {
    title: "Owner",
    text: "Sees the whole company. Creates warehouses, invites employees, sets permissions and chooses the plan.",
  },
  {
    title: "Warehouse manager",
    text: "Runs the warehouses assigned to them: purchase orders, sales orders, returns, counts and transfers.",
  },
  {
    title: "Warehouse staff",
    text: "Receives, stores, picks, packs and delivers. With the owner's permission, a staff member also takes orders from shops.",
  },
  {
    title: "Supplier",
    text: "Logs in to a portal and sees only the purchase orders sent to them. Suppliers do not count as users.",
  },
];

export function RolesSection() {
  return (
    <section aria-labelledby="roles-heading" className="border-t border-hairline">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id="roles-heading" className="text-display-lg">
            The right view for every person
          </h2>
          <p className="text-body-md text-muted">
            Each role sees and does only what its job needs.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role) => (
            <li key={role.title}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{role.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-3">
                  <p className="text-body-sm text-muted">{role.text}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
