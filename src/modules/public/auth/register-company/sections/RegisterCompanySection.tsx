"use client";

import Link from "next/link";
import { useState } from "react";
import { AUTH_MESSAGES } from "@/modules/public/auth/constants/auth-messages";
import { SetupSteps } from "@/modules/public/auth/register-company/components/SetupSteps";
import type { TSetupFeedback } from "@/modules/public/auth/register-company/components/SetupFeedback";
import styles from "@/modules/public/auth/register-company/register-company.module.css";
import { CompanyAccountStep } from "@/modules/public/auth/register-company/sections/CompanyAccountStep";

export function RegisterCompanySection() {
  const [feedback, setFeedback] = useState<TSetupFeedback | null>(null);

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
        <SetupSteps currentStep={1} companyName="" importDemoData={false} />
        <CompanyAccountStep feedback={feedback} onFeedback={setFeedback} />
      </div>
    </main>
  );
}
