"use client";

import { Keyboard, PackageCheck } from "lucide-react";
import { useState } from "react";
import { FilterChips } from "@/components/data-table/FilterChips";
import { FieldRow, FormError, TextField } from "@/components/form/FormField";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatClock } from "@/lib/formatDate";
import { countOf, matchesCode } from "../picking-progress";
import type { TPacking, TPickOrder } from "../picking.types";
import { beep } from "./beep";
import { PackSquares } from "./PackSquares";
import { ScanField } from "./ScanField";
import { ShopBox } from "./ShopBox";

type TPackBoardProps = {
  packing: TPacking;
  order: TPickOrder;
  pickHref: string;
  isPacking: boolean;
  errorMessage: string;
  onPack: (lines: { salesOrderItemId: string; scanned: number }[]) => void;
};

type TLastScan = { id: number; text: string; time: string; isRight: boolean };


export function PackBoard(props: TPackBoardProps) {
  const { packing, order, pickHref, isPacking, errorMessage, onPack } = props;
  const [counted, setCounted] = useState<Record<string, number>>({});
  const [scans, setScans] = useState<TLastScan[]>([]);
  const [tab, setTab] = useState("all");
  const [isTyping, setTyping] = useState(false);

  const total = packing.lines.reduce((sum, line) => sum + line.quantity, 0);
  const inBox = packing.lines.reduce((sum, line) => sum + (counted[line.salesOrderItemId] ?? 0), 0);
  const notPicked = packing.lines.filter((line) => line.picked < line.quantity);
  const isComplete = total > 0 && inBox === total;
  const wrong = scans.filter((scan) => !scan.isRight).length;
  const last = scans[0];
  const visible =
    tab === "all" ? packing.lines : packing.lines.filter((line) => line.salesOrderItemId === tab);

  const note = (text: string, isRight: boolean) => {
    if (!isRight) beep();
    else navigator.vibrate?.(60);
    setScans((list) => [
      { id: (list[0]?.id ?? 0) + 1, text, time: formatClock(new Date().toISOString()), isRight },
      ...list.slice(0, 4),
    ]);
  };

  const scan = (code: string) => {
    const line = packing.lines.find((item) => matchesCode(item.product, code));
    if (!line) {
      note(`${code} is not in this order`, false);
      return;
    }
    const done = counted[line.salesOrderItemId] ?? 0;
    if (done >= line.quantity) {
      note(`All ${line.product.name} are in the box already`, false);
      return;
    }
    setCounted((all) => ({ ...all, [line.salesOrderItemId]: done + 1 }));
    note(line.product.name, true);
  };

  return (
    <>
      <div className="grid items-start gap-5 lg:grid-cols-5">
        <div className="order-2 flex min-w-0 flex-col gap-3 lg:order-1 lg:col-span-3">
          <Panel className="flex flex-col gap-4 p-4 sm:p-5">
            <ShowIf condition={packing.lines.length > 1}>
              <FilterChips
                label="Products"
                value={tab}
                onChange={setTab}
                chips={[
                  { value: "all", label: "All", count: total },
                  ...packing.lines.map((line) => ({
                    value: line.salesOrderItemId,
                    label: line.product.name,
                    count: line.quantity,
                  })),
                ]}
              />
            </ShowIf>
            <ScanField
              label="Barcode of the piece"
              error={last && !last.isRight ? last.text : undefined}
              onCode={scan}
            />
            <BaseButton
              variant="ghost"
              className="self-start"
              aria-expanded={isTyping}
              onClick={() => setTyping((value) => !value)}
            >
              <Keyboard aria-hidden="true" />
              Type the number
            </BaseButton>
            <SmoothResizeWrapper>
              <ShowIf condition={isTyping}>
                <FieldRow>
                  {visible.map((line) => (
                    <TextField
                      key={line.salesOrderItemId}
                      label={line.product.name}
                      unitAfter={`of ${line.quantity}`}
                      inputMode="numeric"
                      value={String(counted[line.salesOrderItemId] ?? "")}
                      onChange={(value) =>
                        setCounted((all) => ({
                          ...all,
                          [line.salesOrderItemId]: Math.min(
                            line.quantity,
                            Number(value.replace(/\D/g, "")),
                          ),
                        }))
                      }
                    />
                  ))}
                </FieldRow>
              </ShowIf>
            </SmoothResizeWrapper>
          </Panel>
          <Panel className="p-4 sm:p-5">
            <PackSquares lines={visible} counted={counted} />
          </Panel>
        </div>

        <div className="order-1 flex min-w-0 flex-col gap-3 lg:order-2 lg:col-span-2">
          <div
            role="status"
            className={cn(
              "flex items-center justify-between gap-4 rounded-md px-6 py-5 lg:flex-col lg:py-10 lg:text-center",
              isComplete ? "bg-success text-canvas" : "border border-hairline bg-canvas",
            )}
          >
            <span className="text-display-xl font-bold tabular-nums">{inBox}</span>
            <span className="flex flex-col items-end lg:items-center">
              <span className="text-title-md font-semibold">of {total} in the box</span>
              <span className={cn("text-body-sm", isComplete ? "text-canvas" : "text-muted")}>
                {wrong === 0 ? "No wrong product" : countOf(wrong, "wrong scan")}
              </span>
            </span>
          </div>
          <ShowIf condition={scans.length > 0}>
            <Panel className="flex flex-col gap-1 p-4">
              <h2 className="text-title-sm font-semibold">Last scans</h2>
              <ul className="flex flex-col">
                {scans.map((item) => (
                  <li key={item.id} className="flex justify-between gap-3 py-1 text-body-sm">
                    <span className={cn("min-w-0 truncate", !item.isRight && "text-error-strong")}>
                      {item.text}
                    </span>
                    <span className="shrink-0 text-muted tabular-nums">{item.time}</span>
                  </li>
                ))}
              </ul>
            </Panel>
          </ShowIf>
          <ShopBox order={order} />
        </div>
      </div>

      <Panel className="sticky bottom-0 z-10 flex flex-col gap-3 p-3 shadow-float sm:px-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="hidden text-body-sm text-muted sm:block">
            The invoice is made now. The stock goes down when the goods leave.
          </p>
          <ShowIf condition={notPicked.length > 0}>
            <p role="alert" className="text-body-sm text-error-strong">
              {notPicked
                .map(
                  (line) =>
                    `${countOf(line.quantity - line.picked, "piece")} of ${line.product.name}`,
                )
                .join(", ")}{" "}
              not picked yet.
            </p>
          </ShowIf>
          <FormError message={errorMessage} />
        </div>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button asChild variant="secondary" size="lg">
            <Link href={pickHref}>Back to picking</Link>
          </Button>
          <BaseButton
            size="lg"
            isLoading={isPacking}
            disabled={!isComplete || notPicked.length > 0}
            onClick={() =>
              onPack(
                packing.lines.map((line) => ({
                  salesOrderItemId: line.salesOrderItemId,
                  scanned: counted[line.salesOrderItemId] ?? 0,
                })),
              )
            }
          >
            <PackageCheck aria-hidden="true" />
            Pack and make the invoice
          </BaseButton>
        </div>
      </Panel>
    </>
  );
}
