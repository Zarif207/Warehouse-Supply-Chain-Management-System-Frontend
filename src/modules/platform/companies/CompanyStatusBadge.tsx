import { Badge } from "@/components/ui/badge";
import { statusLabels } from "./company-labels";
import type { TCompanyStatus } from "./companies.types";

type TCompanyStatusBadgeProps = {
  status: TCompanyStatus;
};

const statusVariant = {
  ACTIVE: "neutral",
  SUSPENDED: "error",
} as const;

export function CompanyStatusBadge(props: TCompanyStatusBadgeProps) {
  const { status } = props;
  return <Badge variant={statusVariant[status]}>{statusLabels[status]}</Badge>;
}
