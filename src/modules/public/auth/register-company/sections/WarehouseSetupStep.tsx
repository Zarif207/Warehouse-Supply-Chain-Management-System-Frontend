"use client";

import { useState, type FormEvent } from "react";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import {
  SetupFeedback,
  type TSetupFeedback,
} from "@/modules/public/auth/register-company/components/SetupFeedback";
import styles from "@/modules/public/auth/register-company/register-company.module.css";
import { saveWarehouseSetup } from "@/modules/public/auth/register-company/services/register-company.service";

type TWarehouseSetupStepProps = {
  feedback: TSetupFeedback | null;
  onFeedback: (feedback: TSetupFeedback | null) => void;
  onBack: () => void;
};

type TFieldErrors = {
  warehouseName?: string;
  shortCode?: string;
  address?: string;
  zones?: string;
  racksPerZone?: string;
  shelvesPerRack?: string;
};

const SHORT_CODE_PATTERN = /^[A-Za-z0-9-]{2,10}$/;

function parseCount(value: string): number | null {
  if (!/^\d+$/.test(value.trim())) {
    return null;
  }
  const parsed = Number(value.trim());
  return parsed >= 1 ? parsed : null;
}

export function WarehouseSetupStep(props: TWarehouseSetupStepProps) {
  const { feedback, onFeedback, onBack } = props;

  // Prefilled with the reference design's example values.
  const [warehouseName, setWarehouseName] = useState("Dhaka Central");
  const [shortCode, setShortCode] = useState("DHK");
  const [address, setAddress] = useState("Plot 14, Tejgaon Industrial Area, Dhaka 1208");
  const [zones, setZones] = useState("4");
  const [racksPerZone, setRacksPerZone] = useState("6");
  const [shelvesPerRack, setShelvesPerRack] = useState("22");
  const [fieldErrors, setFieldErrors] = useState<TFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const zoneCount = parseCount(zones);
  const rackCount = parseCount(racksPerZone);
  const shelfCount = parseCount(shelvesPerRack);
  const hasValidLayout =
    zoneCount !== null && zoneCount <= 26 && rackCount !== null && shelfCount !== null;
  const totalShelves = hasValidLayout ? zoneCount * rackCount * shelfCount : null;
  const zoneLetters =
    zoneCount !== null && zoneCount <= 26
      ? Array.from({ length: zoneCount }, (_, index) => String.fromCharCode(65 + index))
      : ["A", "B", "C", "D"];
  const exampleRack = rackCount !== null ? Math.min(3, rackCount) : 3;
  const exampleShelf = shelfCount !== null ? Math.min(12, shelfCount) : 12;

  function clearFieldError(field: keyof TFieldErrors) {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    onFeedback(null);
  }

  function validate(): TFieldErrors {
    const errors: TFieldErrors = {};
    if (!warehouseName.trim()) {
      errors.warehouseName = AUTH_MESSAGES.warehouseNameRequired;
    }
    if (!shortCode.trim()) {
      errors.shortCode = AUTH_MESSAGES.warehouseCodeRequired;
    } else if (!SHORT_CODE_PATTERN.test(shortCode.trim())) {
      errors.shortCode = AUTH_MESSAGES.warehouseCodeInvalid;
    }
    if (!address.trim()) {
      errors.address = AUTH_MESSAGES.warehouseAddressRequired;
    }
    if (zoneCount === null || zoneCount > 26) {
      errors.zones = AUTH_MESSAGES.zonesInvalid;
    }
    if (rackCount === null) {
      errors.racksPerZone = AUTH_MESSAGES.shelfLayoutInvalid;
    }
    if (shelfCount === null) {
      errors.shelvesPerRack = AUTH_MESSAGES.shelfLayoutInvalid;
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const errors = validate();
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) {
      onFeedback(null);
      return;
    }

    setIsSubmitting(true);
    onFeedback(null);
    try {
      await saveWarehouseSetup({
        warehouseName: warehouseName.trim(),
        shortCode: shortCode.trim().toUpperCase(),
        address: address.trim(),
        zones: zoneCount ?? 0,
        racksPerZone: rackCount ?? 0,
        shelvesPerRack: shelfCount ?? 0,
      });
    } catch (error) {
      onFeedback({
        variant: "info",
        message:
          error instanceof Error ? error.message : AUTH_MESSAGES.warehouseSetupUnavailable,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSkip() {
    onFeedback({ variant: "info", message: AUTH_MESSAGES.warehouseSkipUnavailable });
  }

  return (
    <section className={styles.card} aria-labelledby="warehouse-heading">
      <div>
        <span className={styles.chip}>Step 2 of 4</span>
        <h1 id="warehouse-heading" className={styles.title}>
          Set up your first warehouse
        </h1>
        <p className={styles.subtitle}>
          Give every product an address. Your plan decides how many warehouses you can add later.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.grid2}>
          <label className={styles.label} htmlFor="warehouse-name">
            Warehouse name
            <input
              id="warehouse-name"
              name="warehouseName"
              className={
                fieldErrors.warehouseName
                  ? `${styles.input} ${styles.inputInvalid}`
                  : styles.input
              }
              value={warehouseName}
              autoComplete="organization"
              aria-invalid={fieldErrors.warehouseName ? true : undefined}
              aria-describedby={fieldErrors.warehouseName ? "warehouse-name-error" : undefined}
              onChange={(event) => {
                setWarehouseName(event.target.value);
                clearFieldError("warehouseName");
              }}
            />
            {fieldErrors.warehouseName ? (
              <span id="warehouse-name-error" className={styles.fieldError} role="alert">
                {fieldErrors.warehouseName}
              </span>
            ) : null}
          </label>

          <label className={styles.label} htmlFor="warehouse-code">
            Short code
            <input
              id="warehouse-code"
              name="shortCode"
              className={
                fieldErrors.shortCode ? `${styles.input} ${styles.inputInvalid}` : styles.input
              }
              value={shortCode}
              autoCapitalize="characters"
              spellCheck={false}
              aria-invalid={fieldErrors.shortCode ? true : undefined}
              aria-describedby={fieldErrors.shortCode ? "warehouse-code-error" : undefined}
              onChange={(event) => {
                setShortCode(event.target.value);
                clearFieldError("shortCode");
              }}
            />
            {fieldErrors.shortCode ? (
              <span id="warehouse-code-error" className={styles.fieldError} role="alert">
                {fieldErrors.shortCode}
              </span>
            ) : null}
          </label>

          <label className={`${styles.label} ${styles.spanFull}`} htmlFor="warehouse-address">
            Address
            <input
              id="warehouse-address"
              name="address"
              className={
                fieldErrors.address ? `${styles.input} ${styles.inputInvalid}` : styles.input
              }
              value={address}
              autoComplete="street-address"
              aria-invalid={fieldErrors.address ? true : undefined}
              aria-describedby={fieldErrors.address ? "warehouse-address-error" : undefined}
              onChange={(event) => {
                setAddress(event.target.value);
                clearFieldError("address");
              }}
            />
            {fieldErrors.address ? (
              <span id="warehouse-address-error" className={styles.fieldError} role="alert">
                {fieldErrors.address}
              </span>
            ) : null}
          </label>
        </div>

        <div className={styles.shelfSection}>
          <h2 className={styles.sectionTitle}>Shelf layout</h2>
          <div className={styles.grid3}>
            <label className={styles.label} htmlFor="zones">
              Zones
              <input
                id="zones"
                name="zones"
                className={fieldErrors.zones ? `${styles.input} ${styles.inputInvalid}` : styles.input}
                value={zones}
                inputMode="numeric"
                aria-invalid={fieldErrors.zones ? true : undefined}
                aria-describedby={fieldErrors.zones ? "zones-error" : undefined}
                onChange={(event) => {
                  setZones(event.target.value);
                  clearFieldError("zones");
                }}
              />
              {fieldErrors.zones ? (
                <span id="zones-error" className={styles.fieldError} role="alert">
                  {fieldErrors.zones}
                </span>
              ) : null}
            </label>

            <label className={styles.label} htmlFor="racks-per-zone">
              Racks per zone
              <input
                id="racks-per-zone"
                name="racksPerZone"
                className={
                  fieldErrors.racksPerZone
                    ? `${styles.input} ${styles.inputInvalid}`
                    : styles.input
                }
                value={racksPerZone}
                inputMode="numeric"
                aria-invalid={fieldErrors.racksPerZone ? true : undefined}
                aria-describedby={fieldErrors.racksPerZone ? "racks-per-zone-error" : undefined}
                onChange={(event) => {
                  setRacksPerZone(event.target.value);
                  clearFieldError("racksPerZone");
                }}
              />
              {fieldErrors.racksPerZone ? (
                <span id="racks-per-zone-error" className={styles.fieldError} role="alert">
                  {fieldErrors.racksPerZone}
                </span>
              ) : null}
            </label>

            <label className={styles.label} htmlFor="shelves-per-rack">
              Shelves per rack
              <input
                id="shelves-per-rack"
                name="shelvesPerRack"
                className={
                  fieldErrors.shelvesPerRack
                    ? `${styles.input} ${styles.inputInvalid}`
                    : styles.input
                }
                value={shelvesPerRack}
                inputMode="numeric"
                aria-invalid={fieldErrors.shelvesPerRack ? true : undefined}
                aria-describedby={
                  fieldErrors.shelvesPerRack ? "shelves-per-rack-error" : undefined
                }
                onChange={(event) => {
                  setShelvesPerRack(event.target.value);
                  clearFieldError("shelvesPerRack");
                }}
              />
              {fieldErrors.shelvesPerRack ? (
                <span id="shelves-per-rack-error" className={styles.fieldError} role="alert">
                  {fieldErrors.shelvesPerRack}
                </span>
              ) : null}
            </label>
          </div>

          <div className={styles.shelfPreview}>
            <div className={styles.zoneGrid} aria-hidden="true">
              {zoneLetters.map((letter, index) => (
                <span
                  key={letter}
                  className={
                    index === 0 ? `${styles.zoneTile} ${styles.zoneTileFirst}` : styles.zoneTile
                  }
                >
                  {letter}
                </span>
              ))}
            </div>
            <div className={styles.shelfSummary}>
              <span className={styles.shelfCount}>
                {totalShelves !== null
                  ? `${totalShelves.toLocaleString("en-US")} shelves will be created`
                  : "Enter the shelf layout to see how many shelves will be created"}
              </span>
              <span className={styles.shelfCodes}>
                Codes look like{" "}
                <strong>
                  A-{exampleRack}-{exampleShelf}
                </strong>
                : zone A, rack {exampleRack}, shelf {exampleShelf}
              </span>
            </div>
          </div>
        </div>

        <label className={styles.checkboxBox} htmlFor="quarantine">
          <input id="quarantine" type="checkbox" checked disabled className={styles.checkbox} />
          <span className={styles.checkboxText}>
            <span className={styles.checkboxTitle}>Quarantine area, always included</span>
            <span className={styles.checkboxDescription}>
              Damaged, returned and expired goods wait here and can&apos;t be sold until a manager
              decides.
            </span>
          </span>
        </label>

        {feedback ? <SetupFeedback feedback={feedback} /> : null}

        <div className={styles.footer}>
          <button type="button" className={styles.button} onClick={onBack}>
            Back
          </button>
          <div className={styles.footerActions}>
            <button type="button" className={styles.button} onClick={handleSkip}>
              Skip for now
            </button>
            <button
              type="submit"
              className={`${styles.button} ${styles.buttonPrimary}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving…" : "Continue"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
