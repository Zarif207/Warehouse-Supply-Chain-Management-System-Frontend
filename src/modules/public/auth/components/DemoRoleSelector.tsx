import styles from "@/modules/public/auth/components/auth-split.module.css";

export type TDemoRole = "Owner" | "Manager" | "Staff" | "Supplier";

const DEMO_ROLES: readonly TDemoRole[] = ["Owner", "Manager", "Staff", "Supplier"];

type TDemoRoleSelectorProps = {
  onSelect: (role: TDemoRole) => void;
  disabled?: boolean;
};

/*
 * Demo-company role picker from the reference design. These are buttons,
 * not links: selecting a role must never grant unauthenticated access, so
 * the parent decides what happens (currently an explanatory message until
 * the backend demo/company session exists).
 */
export function DemoRoleSelector(props: TDemoRoleSelectorProps) {
  const { onSelect, disabled = false } = props;

  return (
    <div className={styles.demoRoles}>
      <span className={styles.demoRolesLabel}>Try the demo company as</span>
      <div className={styles.demoRolesGrid}>
        {DEMO_ROLES.map((role) => (
          <button
            key={role}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(role)}
            className={styles.demoRoleButton}
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  );
}
