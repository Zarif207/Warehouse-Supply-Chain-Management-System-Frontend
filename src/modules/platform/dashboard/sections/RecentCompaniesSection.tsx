import { Link } from "@/components/navigation/Link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatDate";
import { CompanyStatusBadge } from "../../companies/CompanyStatusBadge";
import { getPlanName } from "../../companies/company-labels";
import type { TCompany } from "../../companies/companies.types";

type TRecentCompaniesSectionProps = {
  companies: TCompany[];
};

export function RecentCompaniesSection(props: TRecentCompaniesSectionProps) {
  const { companies } = props;

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-display-sm">New companies</CardTitle>
          <CardDescription>The latest companies to register.</CardDescription>
        </div>
        <Link href="/platform/companies" prefetch={false} className="text-caption underline">
          View all
        </Link>
      </CardHeader>
      <CardContent className="px-2 pt-2 pb-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {companies.map((company) => (
              <TableRow key={company.id}>
                <TableCell className="text-title-sm">{company.name}</TableCell>
                <TableCell>{getPlanName(company)}</TableCell>
                <TableCell>
                  <CompanyStatusBadge status={company.status} />
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted">
                  {formatDate(company.createdAt.slice(0, 10))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
