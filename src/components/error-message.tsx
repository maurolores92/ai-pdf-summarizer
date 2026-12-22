type ErrorMessageProps = { children: string };

export function ErrorMessage({ children }: ErrorMessageProps) {
  return (
    <p
      role="alert"
      className="rounded-lg border border-danger px-4 py-3 text-sm text-danger"
    >
      {children}
    </p>
  );
}
