"use client";

import { PackageX, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { ErrorState } from "@/components/ErrorState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toFieldErrors, isApiError } from "@/lib/apiError";
import { formatDate } from "@/lib/formatDate";
import { isInQuarantine } from "../returns-summary";
import type { TReturnFormValues } from "../returns.types";
import { useCreateReturn, useQuarantine, useReturns } from "../services/returns.service.hooks";
import { ReturnDecisionForm } from "./ReturnDecisionForm";
import { ReturnFormDialog } from "./ReturnFormDialog";
import { ReturnsList } from "./ReturnsList";
import { ReturnsSummary } from "./ReturnsSummary";

type TReturnsSectionProps = {
  companySlug: string;
};

export function ReturnsSection(props: TReturnsSectionProps) {
  const { companySlug } = props;
  const returnsQuery = useReturns({ status: "all" });
  const quarantineQuery = useQuarantine();
  const create = useCreateReturn();
  const [selectedId, setSelectedId] = useState("");
  const [recording, setRecording] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});

  if (returnsQuery.isPending) return <Skeleton className="h-96 w-full" aria-busy="true" />;
  if (returnsQuery.isError) {
    const error = returnsQuery.error;
    if (isApiError(error) && error.kind === "forbidden") {
      return <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />;
    }
    return <ErrorState message={error.message} onRetry={() => returnsQuery.refetch()} />;
  }

  const returns = returnsQuery.data.pages.flatMap((page) => page.data);
  const selected = returns.find((item) => item.id === selectedId) ?? returns[0];

  const handleRecord = (values: TReturnFormValues) => {
    create.mutate(values, {
      onSuccess: () => {
        toast.success("Return recorded", { description: "The pieces are in quarantine." });
        setRecording(false);
        setServerErrors({});
      },
      onError: (error) => {
        const fields = toFieldErrors(error);
        if (Object.keys(fields).length > 0) setServerErrors(fields);
        else toast.error(error.message);
      },
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Returns"
        description="Returned pieces wait in quarantine. A manager checks each one and decides: put back, dispose, or send back to the supplier."
        actions={
          <Button onClick={() => setRecording(true)}>
            <Plus aria-hidden="true" />
            Record a return
          </Button>
        }
      />
      <ReturnsSummary returns={returns} />
      {!selected ? (
        <div className="rounded-md border border-hairline bg-canvas">
          <EmptyState
            icon={PackageX}
            title="No returns yet"
            description="Returns show up here when a shop sends goods back."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          <ReturnsList returns={returns} selectedId={selected.id} onSelect={setSelectedId} />
          <section
            aria-label={`Return ${selected.returnNumber}`}
            className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6"
          >
            <div className="flex flex-col gap-1">
              <h2 className="text-title-md">{selected.returnNumber}</h2>
              <p className="text-body-sm text-muted">
                {selected.shop.name} · {selected.salesOrder.soNumber} ·{" "}
                {formatDate(selected.createdAt.slice(0, 10))} ·{" "}
                {isInQuarantine(selected) ? "in quarantine" : "decided"}
              </p>
            </div>
            <ReturnDecisionForm
              key={`${selected.id}-${selected.status}`}
              item={selected}
              quarantine={quarantineQuery.data ?? []}
            />
          </section>
        </div>
      )}
      {returnsQuery.hasNextPage && (
        <Button
          variant="secondary"
          className="w-fit"
          disabled={returnsQuery.isFetchingNextPage}
          onClick={() => returnsQuery.fetchNextPage()}
        >
          Load more returns
        </Button>
      )}
      <ReturnFormDialog
        key={String(recording)}
        open={recording}
        saving={create.isPending}
        serverErrors={serverErrors}
        onSave={handleRecord}
        onClose={() => {
          setRecording(false);
          setServerErrors({});
        }}
      />
    </div>
  );
}
