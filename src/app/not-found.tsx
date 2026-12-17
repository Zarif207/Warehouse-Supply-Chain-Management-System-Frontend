import { SearchX } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center">
      <EmptyState
        icon={SearchX}
        title="Page not found"
        description="The page may have moved, or the link may be wrong."
        action={
          <Button asChild variant="secondary" size="sm">
            <Link href="/">Go to home</Link>
          </Button>
        }
      />
    </main>
  );
}
