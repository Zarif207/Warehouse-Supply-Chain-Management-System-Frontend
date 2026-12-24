import styles from "@/modules/public/auth/components/auth-split.module.css";

/*
 * Animated welcome mascot from the sign-in reference design: a cardboard-box
 * character that bobs, tilts, blinks and waves (CSS keyframes in the auth
 * CSS module, disabled under prefers-reduced-motion).
 */
export function WelcomeMascot() {
  return (
    <span aria-hidden="true" className={styles.mascot}>
      <svg
        width="92"
        height="107"
        viewBox="0 0 120 140"
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        <ellipse
          className={styles.mascotShadow}
          cx="60"
          cy="132"
          rx="34"
          ry="6"
          fill="rgba(34,34,34,.18)"
        />
        <g className={styles.mascotBob}>
          <rect x="40" y="108" width="10" height="20" rx="4" fill="#222222" />
          <rect x="70" y="108" width="10" height="20" rx="4" fill="#222222" />
          <rect x="34" y="124" width="18" height="8" rx="4" fill="#EE0000" />
          <rect x="68" y="124" width="18" height="8" rx="4" fill="#EE0000" />
          <g className={styles.mascotTilt}>
            <path d="M22 44L60 30l38 14-38 14z" fill="#EDC08A" />
            <path d="M22 44l38 14v54L22 98z" fill="#D9A066" />
            <path d="M98 44L60 58v54l38-14z" fill="#C28A52" />
            <path d="M41 37l38 14" stroke="#B7793D" strokeWidth="7" />
            <path d="M22 44l-8 -12 38-12 8 10z" fill="#E3B47C" />
            <path d="M98 44l8-12-38-12-8 10z" fill="#E3B47C" />
            <rect
              x="66"
              y="84"
              width="22"
              height="14"
              rx="2"
              fill="#FFFFFF"
              transform="skewY(-20)"
            />
            <ellipse
              className={styles.mascotEye}
              cx="34"
              cy="72"
              rx="4.2"
              ry="5.6"
              fill="#222222"
            />
            <ellipse
              className={styles.mascotEye}
              cx="50"
              cy="78"
              rx="4.2"
              ry="5.6"
              fill="#222222"
            />
            <circle cx="35.5" cy="70" r="1.4" fill="#FFFFFF" />
            <circle cx="51.5" cy="76" r="1.4" fill="#FFFFFF" />
            <ellipse cx="28" cy="82" rx="4" ry="2.6" fill="#EE0000" opacity=".7" />
            <ellipse cx="55" cy="90" rx="4" ry="2.6" fill="#EE0000" opacity=".7" />
            <path
              d="M36 86q6 6 13 3"
              stroke="#222222"
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M24 78q-12 8-8 22"
              stroke="#C28A52"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
          </g>
          <g className={styles.mascotWave}>
            <path
              d="M96 74q14-10 16-26"
              stroke="#C28A52"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="112" cy="46" r="5.5" fill="#FFFFFF" stroke="#C28A52" strokeWidth="2.5" />
          </g>
        </g>
      </svg>
      <span className={styles.mascotBubble}>Welcome back!</span>
    </span>
  );
}
