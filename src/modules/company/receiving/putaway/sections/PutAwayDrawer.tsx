import {
  Box,
  Check,
  Grid3x3,
  Minus,
  Package,
  Plus,
  ScanBarcode,
  type LucideIcon,
} from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { FormError, TextField } from "@/components/form/FormField";
import { LoadFailedLine } from "@/components/form/LoadFailedLine";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { toFieldErrors } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatDate, todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { useWarehouseMap } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { getShelfPlaces, isExpired, isSameCode, type TShelfPlace } from "../putaway-calc";
import type { TPutawayTask } from "../putaway.types";
import { useCreatePutaway, useProductCode } from "../services/putaway.service.hooks";
import { CodeEntry } from "./CodeEntry";
import { RackDrawing } from "./RackDrawing";

type TPutAwayDrawerProps = {
  // The row as it was when the drawer opened.
  task: TPutawayTask;
  isOpen: boolean;
  onClose: () => void;
  // Set when the person has just scanned the product to find this row.
  scannedCode: string;
};

export function PutAwayDrawer(props: TPutAwayDrawerProps) {
  const { task, isOpen, onClose, scannedCode } = props;
  const map = useWarehouseMap(task.warehouse.id);
  const productCode = useProductCode(task.product.id, task.product.sku);
  const createPutaway = useCreatePutaway();
  const quantityId = useId();
  const movable = task.onHand - task.reserved;

  const [isProductChecked, setProductChecked] = useState(scannedCode !== "");
  const [isShelfChecked, setShelfChecked] = useState(false);
  const [wrongCode, setWrongCode] = useState("");
  const [wrongProduct, setWrongProduct] = useState("");
  const [chosenId, setChosenId] = useState("");
  const [quantity, setQuantity] = useState(String(movable));

  const places = map.data ? getShelfPlaces(map.data) : [];
  const targetId = chosenId || task.suggestedShelf?.id;
  const place = places.find((item) => item.id === targetId);
  const barcode = productCode.data?.barcode;
  const expired = isExpired(task, todayInDhaka());
  const amount = Number(quantity);
  const amountError =
    Number.isInteger(amount) && amount >= 1 && amount <= movable
      ? ""
      : `Type a number from 1 to ${formatCount(movable)}.`;
  const fieldErrors = toFieldErrors(createPutaway.error);
  const quantityError = amountError || fieldErrors["lines.0.quantity"] || "";
  const shelfError = wrongCode
    ? place
      ? `That is ${wrongCode}. Take it to ${place.code}.`
      : `${wrongCode} is not a shelf in this warehouse.`
    : fieldErrors["lines.0.shelfId"];
  const isReady = isProductChecked && isShelfChecked && !!place && !amountError;
  const step = !isProductChecked ? 1 : !isShelfChecked ? 2 : 3;

  const checkProduct = (code: string) => {
    const isRight = isSameCode(code, task.product.sku) || isSameCode(code, barcode);
    setProductChecked(isRight);
    setWrongProduct(isRight ? "" : `${code} is not ${task.product.name}.`);
  };
  const checkShelf = (code: string) => {
    // With no shelf asked for yet, the shelf that is scanned is the one chosen.
    const scanned = place ? undefined : places.find((item) => isSameCode(code, item.code));
    if (scanned) setChosenId(scanned.id);
    const isRight = !!scanned || (!!place && isSameCode(code, place.code));
    setShelfChecked(isRight);
    setWrongCode(isRight ? "" : code);
  };
  const chooseShelf = (id: string) => {
    setChosenId(id);
    setShelfChecked(false);
    setWrongCode("");
    createPutaway.reset();
  };

  const submit = () => {
    if (!place) return;
    createPutaway.mutate(
      [{ stockBalanceId: task.stockBalanceId, shelfId: place.id, quantity: amount }],
      {
        onSuccess: ([result]) => {
          if (result) {
            const rest =
              result.stillWaiting > 0
                ? `${formatCount(result.stillWaiting)} still wait.`
                : "Shops can buy them now.";
            toast.success(
              `${formatCount(result.quantity)} pieces are on ${result.toShelf.code}. ${rest}`,
            );
          }
          onClose();
        },
      },
    );
  };

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      initialPageId="steps"
    >
      <Drawer.Page
        id="steps"
        title={`Put ${formatCount(movable)} ${task.product.name} away`}
        description={
          task.batch
            ? `Batch ${task.batch.batchNumber}${task.batch.expiryDate ? `, until ${formatDate(task.batch.expiryDate.slice(0, 10))}` : ""}`
            : undefined
        }
      >
        <Drawer.Body>
          {expired ? (
            <p role="alert" className="rounded-sm bg-error-soft px-4 py-3 text-body-sm">
              This batch has expired. It cannot go on a selling shelf. Tell your manager.
            </p>
          ) : (
            <>
              {map.error && !map.data ? (
                <LoadFailedLine
                  message="The shelves did not load."
                  error={map.error}
                  onRetry={() => map.refetch()}
                />
              ) : (
                <TargetShelf
                  place={place}
                  isLoading={map.isPending}
                  hasShelves={places.length > 0}
                  productName={task.product.name}
                />
              )}
              <ol className="flex flex-col gap-3">
                <Step
                  icon={ScanBarcode}
                  title="Scan the product"
                  isCurrent={step === 1}
                  isDone={isProductChecked}
                  result={`${task.product.name}, ${barcode ?? task.product.sku}`}
                  onAgain={() => setProductChecked(false)}
                >
                  <CodeEntry
                    label="Barcode or product code"
                    placeholder={barcode ?? task.product.sku}
                    error={wrongProduct}
                    onCode={checkProduct}
                  />
                </Step>
                <Step
                  icon={Grid3x3}
                  title="Scan the shelf"
                  isCurrent={step === 2}
                  isDone={isShelfChecked}
                  result={`${place?.code ?? ""} is the right one`}
                  onAgain={() => setShelfChecked(false)}
                >
                  <CodeEntry
                    label="Shelf code"
                    placeholder={place?.code ?? "Shelf code"}
                    error={shelfError}
                    onCode={checkShelf}
                  />
                </Step>
                <Step
                  icon={Package}
                  title="Say how many"
                  isCurrent={step === 3}
                  isDone={false}
                  result=""
                >
                  <div className="flex flex-col gap-2">
                    <Label htmlFor={quantityId}>Of {formatCount(movable)} pieces</Label>
                    <div className="flex items-center gap-2">
                      <BaseButton
                        variant="secondary"
                        size="icon"
                        className="size-field"
                        aria-label="One less"
                        disabled={amount <= 1}
                        onClick={() => setQuantity(String(amount - 1))}
                      >
                        <Minus aria-hidden="true" />
                      </BaseButton>
                      <Input
                        id={quantityId}
                        inputMode="numeric"
                        className="min-w-0 flex-1 text-center tabular-nums"
                        value={quantity}
                        aria-invalid={quantityError ? true : undefined}
                        onChange={(event) => setQuantity(event.target.value.replace(/\D/g, ""))}
                      />
                      <BaseButton
                        variant="secondary"
                        size="icon"
                        className="size-field"
                        aria-label="One more"
                        disabled={amount >= movable}
                        onClick={() => setQuantity(String(amount + 1))}
                      >
                        <Plus aria-hidden="true" />
                      </BaseButton>
                    </div>
                  </div>
                  <FormError message={quantityError} />
                </Step>
              </ol>
              <FormError
                message={
                  createPutaway.error && Object.keys(fieldErrors).length === 0
                    ? createPutaway.error.message
                    : ""
                }
              />
              <p className="text-body-sm text-muted">
                Shops can buy it as soon as it is on the shelf.
              </p>
            </>
          )}
        </Drawer.Body>
        <Drawer.Footer>
          <BaseButton variant="secondary" onClick={onClose}>
            {expired ? "Close" : "Later"}
          </BaseButton>
          <ShowIf condition={!expired}>
            <BaseButton disabled={!isReady} isLoading={createPutaway.isPending} onClick={submit}>
              {place ? `Put ${formatCount(amountError ? 0 : amount)} on ${place.code}` : "Put away"}
            </BaseButton>
          </ShowIf>
        </Drawer.Footer>
      </Drawer.Page>

      <Drawer.Page id="shelves" title="Another shelf" description={task.warehouse.name}>
        <ShelfChoices places={places} targetId={targetId ?? ""} onChoose={chooseShelf} />
      </Drawer.Page>
    </Drawer>
  );
}

type TTargetShelfProps = {
  place: TShelfPlace | undefined;
  isLoading: boolean;
  hasShelves: boolean;
  productName: string;
};

// Where to carry it, how full that shelf is and where it sits in its rack.
function TargetShelf(props: TTargetShelfProps) {
  const { place, isLoading, hasShelves, productName } = props;
  const drawer = useDrawerSelector();
  const [isRackShown, setRackShown] = useState(false);

  if (isLoading) return <Skeleton className="h-40 w-full rounded-md" />;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col items-center gap-1 rounded-md bg-ink px-4 py-5 text-center text-canvas">
        <p className="text-body-sm">{place ? "Take it to" : "No shelf holds this product yet"}</p>
        <p className="text-4xl font-bold break-all">{place?.code ?? "Choose a shelf"}</p>
        {place ? (
          <p className="text-body-sm">
            {place.zoneName}, rack {place.rackCode}, level {place.level}
          </p>
        ) : null}
      </div>
      {place ? (
        <p className="flex justify-between text-body-sm">
          <span className="text-muted">On this shelf now</span>
          <strong>{place.pieces > 0 ? `${formatCount(place.pieces)} pieces` : "Empty"}</strong>
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <BaseButton
          variant={place ? "secondary" : "primary"}
          size="sm"
          disabled={!hasShelves}
          onClick={() => drawer.goTo("shelves")}
        >
          {place ? "Another shelf" : "Choose a shelf"}
        </BaseButton>
        <ShowIf condition={!!place}>
          <BaseButton
            variant="ghost"
            size="sm"
            className="md:hidden"
            aria-expanded={isRackShown}
            onClick={() => setRackShown((shown) => !shown)}
          >
            {isRackShown ? "Hide the rack" : "Show the rack"}
          </BaseButton>
        </ShowIf>
      </div>
      {place ? (
        <SmoothResizeWrapper>
          <RackDrawing
            place={place}
            productName={productName}
            className={cn(!isRackShown && "max-md:hidden")}
          />
        </SmoothResizeWrapper>
      ) : null}
    </div>
  );
}

type TStepProps = {
  icon: LucideIcon;
  title: string;
  isCurrent: boolean;
  isDone: boolean;
  result: string;
  onAgain?: () => void;
  children: ReactNode;
};

function Step(props: TStepProps) {
  const { icon: Icon, title, isCurrent, isDone, result, onAgain, children } = props;

  return (
    <li className="flex gap-3" aria-current={isCurrent ? "step" : undefined}>
      <span
        className={cn(
          "mt-3 flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-strong",
          isCurrent && "bg-ink text-canvas",
          isDone && "bg-success text-canvas",
        )}
      >
        {isDone ? (
          <Check className="size-5" aria-hidden="true" />
        ) : (
          <Icon className="size-5" aria-hidden="true" />
        )}
      </span>
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-3 rounded-md border border-hairline p-4",
          isCurrent && "border-ink",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-title-sm">{title}</p>
            {isDone ? <p className="text-body-sm break-words text-success">{result}</p> : null}
          </div>
          {isDone && onAgain ? (
            <BaseButton variant="ghost" size="sm" onClick={onAgain}>
              Again
            </BaseButton>
          ) : null}
        </div>
        {isCurrent ? children : null}
      </div>
    </li>
  );
}

type TShelfChoicesProps = {
  places: TShelfPlace[];
  targetId: string;
  onChoose: (shelfId: string) => void;
};

function ShelfChoices(props: TShelfChoicesProps) {
  const { places, targetId, onChoose } = props;
  const drawer = useDrawerSelector();
  const [search, setSearch] = useState("");
  const wanted = search.trim().toLowerCase();
  const shown = places.filter((place) => place.code.toLowerCase().includes(wanted));

  return (
    <Drawer.Body>
      <TextField label="Shelf code" value={search} autoComplete="off" onChange={setSearch} />
      <ul className="flex flex-col gap-2">
        {shown.map((place) => (
          <li key={place.id}>
            <button
              type="button"
              aria-pressed={place.id === targetId}
              onClick={() => {
                onChoose(place.id);
                drawer.goBack();
              }}
              className={cn(
                "flex w-full cursor-pointer items-center gap-3 rounded-md border border-hairline px-4 py-3 text-left hover:border-ink",
                place.id === targetId && "border-ink bg-surface-soft",
              )}
            >
              <Box className="size-5 shrink-0 text-muted" aria-hidden="true" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-title-sm">{place.code}</span>
                <span className="text-body-sm text-muted">{place.zoneName}</span>
              </span>
              <span className="text-body-sm text-muted tabular-nums">
                {place.pieces > 0 ? `${formatCount(place.pieces)} pieces` : "Empty"}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ShowIf condition={shown.length === 0}>
        <p className="text-body-sm text-muted">No shelf has that code.</p>
      </ShowIf>
    </Drawer.Body>
  );
}
