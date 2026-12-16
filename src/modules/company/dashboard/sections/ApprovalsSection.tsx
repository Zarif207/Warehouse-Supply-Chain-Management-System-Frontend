import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TApprovalItem } from "../dashboard.types";

type TApprovalsSectionProps = {
  approvals: TApprovalItem[];
  base: string;
};

// Each item opens its own page to decide. Approve and reject live there, with the full record.
export function ApprovalsSection(props: TApprovalsSectionProps) {
  const { approvals, base } = props;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Waiting for your approval</CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        {approvals.length === 0 ? (
          <p className="pt-4 text-body-sm text-muted">Nothing is waiting for you.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-hairline-soft">
            {approvals.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-4 py-4">
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-caption text-muted">{item.kind}</span>
                  <span className="text-body-sm">{item.title}</span>
                </span>
                <Button asChild variant="secondary" size="sm">
                  <Link href={`${base}/${item.segment}`} prefetch={false}>
                    Review
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
