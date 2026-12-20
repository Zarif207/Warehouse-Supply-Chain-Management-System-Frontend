import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { TEntryState } from "../opening-balances.types";

type TEntryStateProps = { state: TEntryState; name: string; onRemove: () => void };

// A draft can be removed. A saved entry only shows that it is the opening record.
export function EntryState(props: TEntryStateProps) {
  const { state, name, onRemove } = props;

  if (state === "opening") return <Badge>Opening</Badge>;
  return (
    <span className="flex items-center gap-2">
      <Badge variant="outline">Not saved yet</Badge>
      <Button variant="icon" size="icon" aria-label={`Remove ${name}`} onClick={onRemove}>
        <Trash2 aria-hidden="true" />
      </Button>
    </span>
  );
}
