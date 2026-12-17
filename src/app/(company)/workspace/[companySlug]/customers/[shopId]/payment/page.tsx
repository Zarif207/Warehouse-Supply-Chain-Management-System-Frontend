import { RecordPaymentHomeLayout } from "@/modules/company/payments/RecordPaymentHomeLayout";

export default function RecordPaymentPage(
  props: PageProps<"/workspace/[companySlug]/customers/[shopId]/payment">,
) {
  const { params } = props;
  return <RecordPaymentHomeLayout params={params} />;
}
