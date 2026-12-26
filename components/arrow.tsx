export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="14"
      viewBox="0 0 20 14"
      fill="none"
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      <path d="M0 7h17M11 1l6.5 6L11 13" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
