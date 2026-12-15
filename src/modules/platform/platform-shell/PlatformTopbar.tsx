import { MobileNavSheet } from "@/components/navigation/MobileNavSheet";
import { Badge } from "@/components/ui/badge";
import { PlatformNav } from "./PlatformNav";

export function PlatformTopbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-hairline bg-canvas px-4 sm:px-6 lg:px-8">
      <MobileNavSheet title="Platform menu">
        <PlatformNav />
      </MobileNavSheet>
      <div className="ml-auto">
        <Badge variant="primary">Platform admin</Badge>
      </div>
    </header>
  );
}
