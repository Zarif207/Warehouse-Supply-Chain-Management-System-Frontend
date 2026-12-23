"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { TextField } from "@/components/TextField";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUpdateCompanySettings } from "../services/settings.service.hooks";
import { validateExpiringSoonDays } from "../settings-form";
import { defaultExpiringSoonDays, maxExpiringSoonDays } from "../settings.types";

type TExpiryAlertsSectionProps = {
  savedDays: number;
};

export function ExpiryAlertsSection(props: TExpiryAlertsSectionProps) {
  const { savedDays } = props;
  const [draft, setDraft] = useState(String(savedDays));
  const [error, setError] = useState<string>();
  const update = useUpdateCompanySettings();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextError = validateExpiringSoonDays(draft);
    setError(nextError);
    if (nextError) return;
    const days = Number(draft);
    update.mutate(
      { expiringSoonDays: days },
      {
        onSuccess: () => {
          setDraft(String(days));
          toast.success("Expiry alert saved", {
            description: `Goods are marked "expiring soon" ${days} ${days === 1 ? "day" : "days"} before the date.`,
          });
        },
        onError: (saveError) => setError(saveError.message),
      },
    );
  };

  return (
    <section id="expiry" aria-labelledby="expiry-heading" className="scroll-mt-20">
      <Card>
        <form onSubmit={handleSubmit} noValidate>
          <CardHeader>
            <CardTitle id="expiry-heading">Expiry alerts</CardTitle>
            <CardDescription>
              Choose how early goods are marked &quot;expiring soon&quot;, so you have time to sell
              or move them.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-w-xs">
              <TextField
                idPrefix="expiry"
                name="days"
                placeholder="30"
                type="number"
                label="Days before the expiry date"
                value={draft}
                error={error}
                hint={`From 1 to ${maxExpiringSoonDays}. The usual choice is ${defaultExpiringSoonDays}.`}
                onChange={(_name, value) => setDraft(value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              size="sm"
              disabled={draft.trim() === String(savedDays) || update.isPending}
            >
              {update.isPending ? "Saving…" : "Save changes"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </section>
  );
}
