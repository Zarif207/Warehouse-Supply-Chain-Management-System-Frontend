import Link from "next/link";
import type { ReactNode } from "react";
import { WarehouseAnimation } from "@/modules/public/auth/components/WarehouseAnimation";
import styles from "@/modules/public/auth/components/auth-split.module.css";

/*
 * Split-screen authentication layout from the sign-in reference design:
 * dark warehouse branding panel on the left, form panel on the right.
 * Built for reuse by the later authentication pages (create organization,
 * forgot password) so they share the same visual language.
 */

type TAuthSplitLayoutProps = {
  children: ReactNode;
};

const KPI_CARDS = [
  { label: "On hand", value: "13,215", valueClassName: styles.kpiValue },
  {
    label: "Picked today",
    value: "1,284",
    valueClassName: `${styles.kpiValue} ${styles.kpiValueAmber}`,
  },
  {
    label: "Accuracy",
    value: "99.8%",
    valueClassName: `${styles.kpiValue} ${styles.kpiValueRed}`,
  },
] as const;

const TICKER_ITEMS = [
  "PO-1042 received · 96 good, 4 to quarantine",
  "SO-5541 delivered · Banani · 15:42",
  "Mango juice runs out on day 8 · reorder 100 cs",
  "Transfer TR-221 · Dhaka → Chattogram · on the road",
  "Cycle count A-3 · 0 differences",
  "Pick list SO-5541 · 42 lines · 6 min",
] as const;

export function AuthSplitLayout(props: TAuthSplitLayoutProps) {
  const { children } = props;

  return (
    <main className={styles.root}>
      <section className={styles.stage}>
        <div className={styles.stageHeader}>
          <Link href="/" aria-label="StockFlow home" className={styles.brand}>
            <span className={styles.brandMark}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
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
                <rect x="17.3" y="2.7" width="4.6" height="4.6" rx="1.2" fill="#FFFFFF" />
              </svg>
            </span>
            <span className={styles.brandName}>
              stock<span className={styles.brandNameAccent}>flow</span>
            </span>
          </Link>

          <span className={styles.livePill}>
            <span className={styles.liveDot} aria-hidden="true" />
            Dhaka DC-1 · live now
          </span>
        </div>

        <div className={styles.headlineWrap}>
          <h1 className={styles.headline}>
            Every case counted.{" "}
            <span className={styles.headlineUnderline}>Every order on time.</span>
          </h1>
        </div>

        <div className={styles.animationArea}>
          <WarehouseAnimation />
          <div className={styles.kpiRow} aria-hidden="true">
            {KPI_CARDS.map((card) => (
              <div key={card.label} className={styles.kpiCard}>
                <span className={styles.kpiLabel}>{card.label}</span>
                <span className={card.valueClassName}>{card.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.tickerBar} aria-hidden="true">
          <div className={styles.tickerTrack}>
            {[0, 1].map((copy) => (
              <div key={copy} className={styles.tickerGroup}>
                {TICKER_ITEMS.map((item) => (
                  <span key={item} className={styles.tickerItem}>
                    <span className={styles.tickerDot} />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.panel}>{children}</section>
    </main>
  );
}
