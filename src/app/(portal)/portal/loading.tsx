import { PageBody } from "@/components/Panel";
import { Skeleton } from "@/components/ui/skeleton";

// Every portal page is a head panel and its content below.
export default function PortalLoading() {
  return (
    <PageBody aria-busy="true" aria-label="Loading">
      <Skeleton className="h-32 w-full rounded-md" />
      <Skeleton className="h-28 w-full rounded-md" />
      <Skeleton className="h-96 w-full rounded-md" />
    </PageBody>
  );
}
