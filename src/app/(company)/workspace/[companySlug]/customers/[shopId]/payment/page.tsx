import { RecordPaymentHomeLayout } from "@/modules/company/invoices/RecordPaymentHomeLayout";

export default function RecordPaymentPage(
  props: PageProps<"/workspace/[companySlug]/customers/[shopId]/payment">,
) {
  const { params } = props;
  return <RecordPaymentHomeLayout params={params} />;
}
