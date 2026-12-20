import styles from "@/modules/public/auth/register-company/register-company.module.css";

export type TSetupStep = 1 | 2;

type TSetupStepsProps = {
  currentStep: TSetupStep;
  companyName: string;
  importDemoData: boolean;
};

type TStep = {
  number: number;
  title: string;
  description: string;
};

export function SetupSteps(props: TSetupStepsProps) {
  const { currentStep, companyName, importDemoData } = props;

  const steps: TStep[] = [
    {
      number: 1,
      title: "Your company",
      description:
        currentStep === 2
          ? `${companyName} · 30-day trial started · demo data: ${importDemoData ? "yes" : "no"}`
          : "Company name and 30-day free trial",
    },
    { number: 2, title: "First warehouse", description: "Address and shelf layout" },
    {
      number: 3,
      title: "Invite your team",
      description: "Managers, staff and suppliers, by email invitation",
    },
    {
      number: 4,
      title: "Opening stock and dues",
      description: "Goods on your shelves and money shops already owe",
    },
  ];

  return (
    <ol aria-label="Setup steps" className={styles.steps}>
      {steps.map((step) => {
        const isDone = step.number < currentStep;
        const isActive = step.number === currentStep;
        const badgeClassName = isDone
          ? `${styles.stepBadge} ${styles.stepBadgeDone}`
          : isActive
            ? `${styles.stepBadge} ${styles.stepBadgeActive}`
            : `${styles.stepBadge} ${styles.stepBadgeUpcoming}`;

        return (
          <li
            key={step.number}
            aria-current={isActive ? "step" : undefined}
            className={isActive ? `${styles.step} ${styles.stepActive}` : styles.step}
          >
            <span className={badgeClassName} aria-hidden="true">
              {isDone ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              ) : (
                step.number
              )}
            </span>
            <span className={styles.stepText}>
              <span className={styles.stepTitle}>{step.title}</span>
              <span className={styles.stepDescription}>{step.description}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
