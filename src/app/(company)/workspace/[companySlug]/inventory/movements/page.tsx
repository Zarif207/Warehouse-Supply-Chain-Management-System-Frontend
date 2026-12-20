import { StockMovementsHomeLayout } from "@/modules/company/inventory/movements/StockMovementsHomeLayout";

export default function StockMovementsPage(
  props: PageProps<"/workspace/[companySlug]/inventory/movements">,
) {
  const { params } = props;
  return <StockMovementsHomeLayout params={params} />;
}
