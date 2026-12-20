import { OpeningBalancesHomeLayout } from "@/modules/company/opening-balances/OpeningBalancesHomeLayout";

export default function OpeningBalancesPage(
  props: PageProps<"/workspace/[companySlug]/opening-balances">,
) {
  const { params } = props;
  return <OpeningBalancesHomeLayout params={params} />;
}
