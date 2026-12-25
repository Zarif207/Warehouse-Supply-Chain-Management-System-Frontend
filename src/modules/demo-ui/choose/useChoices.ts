import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { TChoice, TChoices } from "./choice.types";

const noChoice: TChoice = { option: null, note: "" };

export type TChoicesState = ReturnType<typeof useChoices>;

// The picks, saved to docs/design/ui-choices.json the moment they are made.
export function useChoices() {
  const [choices, setChoices] = useState<TChoices | null>(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/demo-ui/choices", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then(setChoices)
      .catch(() => {
        if (!controller.signal.aborted) setHasFailed(true);
      });
    return () => controller.abort();
  }, []);

  const read = (id: string) => choices?.[id] ?? noChoice;

  const save = async (id: string, change: Partial<TChoice>) => {
    const before = read(id);
    const next = { ...before, ...change };
    setChoices((all) => ({ ...all, [id]: next }));
    try {
      const response = await fetch("/demo-ui/choices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...next }),
      });
      if (!response.ok) throw new Error(String(response.status));
    } catch {
      setChoices((all) => ({ ...all, [id]: before }));
      toast.error("Your choice was not saved", {
        description: "Check the dev server, then try again.",
      });
    }
  };

  return { read, save, isReady: choices !== null, hasFailed };
}
