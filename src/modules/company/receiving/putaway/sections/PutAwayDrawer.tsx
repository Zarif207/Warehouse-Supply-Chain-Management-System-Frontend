import { Check, Grid3x3, Minus, Package, Plus, ScanBarcode, type LucideIcon } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { FormError } from "@/components/form/FormField";
import { LoadFailedLine } from "@/components/form/LoadFailedLine";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toFieldErrors } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { todayInDhaka } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { useWarehouseMap } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import {
  addPieces,
  getBatchLine,
  getShelfPlaces,
  isExpired,
  isSameCode,
  type TShelfPlace,
} from "../putaway-calc";
import type { TPutawayTask } from "../putaway.types";
import { useCreatePutaway, useProductCode } from "../services/putaway.service.hooks";
import { CodeEntry } from "./CodeEntry";
import { SavedView, type TSavedPutaway } from "./SavedView";
import { ShelfBanner } from "./ShelfBanner";
import { ShelfChoices } from "./ShelfChoices";

type TPutAwayDrawerProps = {
  // The row as it was when the drawer opened.
  task: TPutawayTask;
  isOpen: boolean;
  onClose: () => void;
  // Set when the person has just scanned the product to find this row.
  scannedCode: string;
  // Everything in the receiving area, for the saved view.
  tasks: TPutawayTask[];
};

// The buttons stand together at the right, at their own width.
const footerStyles = "sm:justify-end sm:*:flex-none";

export function PutAwayDrawer(props: TPutAwayDrawerProps) {
  const { task, isOpen, onClose, scannedCode, tasks } = props;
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
  const [isRackShown, setRackShown] = useState(false);
  const [saved, setSaved] = useState<TSavedPutaway | null>(null);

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
  // The suggested shelf is the one that already holds this product.
  const isHome = !!place && place.id === task.suggestedShelf?.id && place.pieces > 0;
  const batchLine = getBatchLine(task);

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
          if (!result) return onClose();
          setSaved({ result, place: addPieces(place, result.quantity), isHome });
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
      {saved ? (
        <Drawer.Page
          id="steps"
          title="On the shelf"
          description={[task.product.name, batchLine?.replace("Batch", "batch")]
            .filter(Boolean)
            .join(", ")}
        >
          <SavedView saved={saved} task={task} tasks={tasks} />
          <Drawer.Footer className={footerStyles}>
            <BaseButton onClick={onClose}>Close</BaseButton>
          </Drawer.Footer>
        </Drawer.Page>
      ) : (
        <Drawer.Page
          id="steps"
          title={`Put ${formatCount(movable)} ${task.product.name} away`}
          description={batchLine}
        >
          {!expired && !(map.error && !map.data) ? (
            <SmoothResizeWrapper className="shrink-0">
              <ShelfBanner
                place={place}
                isLoading={map.isPending}
                productName={task.product.name}
                {...{ isHome, wrongCode, isRackShown }}
              />
            </SmoothResizeWrapper>
          ) : null}
          <Drawer.Body className="gap-3 py-4">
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
                  <ShelfNow
                    place={place}
                    isLoading={map.isPending}
                    hasShelves={places.length > 0}
                    isRackShown={isRackShown}
                    onToggleRack={() => setRackShown((shown) => !shown)}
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
                          placeholder="0"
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
          <Drawer.Footer className={footerStyles}>
            <BaseButton variant="secondary" onClick={onClose}>
              {expired ? "Close" : "Later"}
            </BaseButton>
            <ShowIf condition={!expired}>
              <BaseButton disabled={!isReady} isLoading={createPutaway.isPending} onClick={submit}>
                {place
                  ? `Put ${formatCount(amountError ? 0 : amount)} on ${place.code}`
                  : "Put away"}
              </BaseButton>
            </ShowIf>
          </Drawer.Footer>
        </Drawer.Page>
      )}

      <Drawer.Page id="shelves" title="Another shelf" description={task.warehouse.name}>
        <ShelfChoices places={places} targetId={targetId ?? ""} onChoose={chooseShelf} />
      </Drawer.Page>
    </Drawer>
  );
}

type TShelfNowProps = {
  place: TShelfPlace | undefined;
  isLoading: boolean;
  hasShelves: boolean;
  isRackShown: boolean;
  onToggleRack: () => void;
};

// How full the shelf is, and the way to another one.
function ShelfNow(props: TShelfNowProps) {
  const { place, isLoading, hasShelves, isRackShown, onToggleRack } = props;
  const drawer = useDrawerSelector();

  if (isLoading) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {place ? (
        <p className="text-body-sm">
          <span className="text-muted">On this shelf now</span>{" "}
          <strong>{place.pieces > 0 ? `${formatCount(place.pieces)} pieces` : "Empty"}</strong>
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <ShowIf condition={!!place}>
          <BaseButton
            variant="ghost"
            size="sm"
            className="md:hidden"
            aria-expanded={isRackShown}
            onClick={onToggleRack}
          >
            {isRackShown ? "Hide the rack" : "Show the rack"}
          </BaseButton>
        </ShowIf>
        <BaseButton
          variant={place ? "secondary" : "primary"}
          size="sm"
          disabled={!hasShelves}
          onClick={() => drawer.goTo("shelves")}
        >
          {place ? "Another shelf" : "Choose a shelf"}
        </BaseButton>
      </div>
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
    <li
      aria-current={isCurrent ? "step" : undefined}
      className={cn(
        "flex flex-col gap-3 rounded-md px-4 py-3 shadow-card",
        isCurrent ? "bg-primary-soft" : "bg-canvas",
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-strong text-muted",
            isCurrent && "bg-primary text-on-primary",
            isDone && "bg-success text-canvas",
          )}
        >
          {isDone ? (
            <Check className="size-5" aria-hidden="true" />
          ) : (
            <Icon className="size-5" aria-hidden="true" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-title-md">{title}</p>
          {isDone ? <p className="text-body-sm break-words text-success">{result}</p> : null}
        </div>
        {isDone && onAgain ? (
          <BaseButton variant="ghost" size="sm" onClick={onAgain}>
            Again
          </BaseButton>
        ) : null}
      </div>
      {isCurrent ? children : null}
    </li>
  );
}
