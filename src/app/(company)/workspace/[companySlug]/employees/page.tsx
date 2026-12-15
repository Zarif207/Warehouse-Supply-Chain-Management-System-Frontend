import { EmployeesHomeLayout } from "@/modules/company/employees/EmployeesHomeLayout";

export default function EmployeesPage(props: PageProps<"/workspace/[companySlug]/employees">) {
  const { params } = props;
  return <EmployeesHomeLayout params={params} />;
}
