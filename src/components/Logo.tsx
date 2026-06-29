type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
};

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 2 4 6.8v8.4c0 7.3 4.9 12.1 12 14.8 7.1-2.7 12-7.5 12-14.8V6.8L16 2Z"
        fill="currentColor"
      />
      <path
        d="m11 16.4 3.4 3.4L21.4 12"
        stroke="var(--color-accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className = "", tone = "dark" }: LogoProps) {
  const word = tone === "light" ? "text-white" : "text-ink";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark
        className={`h-7 w-7 ${tone === "light" ? "text-brand-light" : "text-brand"}`}
      />
      <span className={`font-display text-xl font-bold tracking-tight ${word}`}>
        Prohori
      </span>
    </span>
  );
}
