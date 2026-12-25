// The housekeeping-front error mark, drawn with our own error colour.
export function ErrorIcon(props: { className?: string }) {
  return (
    <svg
      className={props.className}
      viewBox="0 0 72 72"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="36" cy="36" r="33" />
      <path d="M44 28 28 44M28 28l16 16" />
    </svg>
  );
}
