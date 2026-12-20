"use client";

import Link from "next/link";
import { useState } from "react";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import {
  SetupSteps,
  type TSetupStep,
} from "@/modules/public/auth/register-company/components/SetupSteps";
import type { TSetupFeedback } from "@/modules/public/auth/register-company/components/SetupFeedback";
import styles from "@/modules/public/auth/register-company/register-company.module.css";
import { CompanyAccountStep } from "@/modules/public/auth/register-company/sections/CompanyAccountStep";
import { WarehouseSetupStep } from "@/modules/public/auth/register-company/sections/WarehouseSetupStep";

/*
 * Create-organization page. The supplied reference design is step 2 of the
 * setup flow ("First warehouse", with "Your company" already complete), so
 * the page lands on that exact screen; Back opens the preserved
 * company-account step in the same shell. No backend is connected yet, so
 * submissions show honest feedback and grant no access (see
 * services/register-company.service.ts).
 */
export function RegisterCompanySection() {
  const [currentStep, setCurrentStep] = useState<TSetupStep>(2);
  const [companyName, setCompanyName] = useState("Rahman Distribution");
  const [importDemoData, setImportDemoData] = useState(false);
  const [feedback, setFeedback] = useState<TSetupFeedback | null>(null);

  function handleCompanyValidated(name: string, demoData: boolean) {
    setCompanyName(name);
    setImportDemoData(demoData);
    setCurrentStep(2);
    setFeedback({ variant: "info", message: AUTH_MESSAGES.registrationUnavailable(demoData) });
  }

  function handleHelp() {
    setFeedback({ variant: "info", message: AUTH_MESSAGES.onboardingHelpUnavailable });
  }

  return (
    <main className={styles.root}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="StockFlow home">
          <span className={styles.brandMark}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                d="M16.5 5H10a3.5 3.5 0 0 0 0 7h4a3.5 3.5 0 0 1 0 7H6"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M8.7 16.3L6 19l2.7 2.7"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="17.3"
                y="2.7"
                width="4.6"
                height="4.6"
                rx="1.2"
                fill="#FFFFFF"
                stroke="none"
              />
            </svg>
          </span>
          <span className={styles.brandName}>StockFlow</span>
        </Link>
        <p className={styles.help}>
          Need help?{" "}
          <button type="button" className={styles.helpButton} onClick={handleHelp}>
            Talk to us
          </button>
        </p>
      </header>

      <div className={styles.content}>
        <SetupSteps
          currentStep={currentStep}
          companyName={companyName}
          importDemoData={importDemoData}
        />
        {currentStep === 2 ? (
          <WarehouseSetupStep
            feedback={feedback}
            onFeedback={setFeedback}
            onBack={() => {
              setFeedback(null);
              setCurrentStep(1);
            }}
          />
        ) : (
          <CompanyAccountStep
            feedback={feedback}
            onFeedback={setFeedback}
            onValidated={handleCompanyValidated}
          />
        )}
      </div>
    </main>
  );
}
