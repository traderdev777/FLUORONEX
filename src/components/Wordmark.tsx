/** Typographic wordmark — TODO: replace with the real FLUORONEX logo (company.logo). */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 20 20" className="h-[16px] w-[16px]" aria-hidden>
        <rect x="0" y="1" width="20" height="4" fill="currentColor" />
        <rect x="0" y="8" width="20" height="4" fill="currentColor" />
        <rect x="0" y="15" width="11" height="4" fill="var(--color-signal)" />
      </svg>
      <span className="font-display text-[17px] font-semibold tracking-[0.14em]">FLUORONEX</span>
    </span>
  );
}
