type AuthDividerProps = {
  label?: string;
};

export function AuthDivider({ label = "OR" }: AuthDividerProps) {
  return (
    <div className="my-7 flex items-center gap-4">
      <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
      <span className="text-xs font-medium text-muted">{label}</span>
      <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
    </div>
  );
}
