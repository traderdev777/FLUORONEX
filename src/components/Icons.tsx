type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "square" as const };

export const ArrowRight = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden {...base}>
    <path d="M1 8h13M9 3l5 5-5 5" />
  </svg>
);
export const ArrowUpRight = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden {...base}>
    <path d="M4 12L12 4M5 4h7v7" />
  </svg>
);
export const Plus = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden {...base}>
    <path d="M8 2v12M2 8h12" />
  </svg>
);
export const Close = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden {...base}>
    <path d="M4 4l12 12M16 4L4 16" />
  </svg>
);
export const Download = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden {...base}>
    <path d="M8 1v10M4 7l4 4 4-4M2 14h12" />
  </svg>
);
export const Search = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden {...base}>
    <circle cx="7" cy="7" r="5" />
    <path d="M11 11l4 4" />
  </svg>
);
export const Phone = ({ className = "h-4 w-4" }: P) => (
  <svg viewBox="0 0 16 16" className={className} aria-hidden {...base}>
    <path d="M3 1.5h3l1.5 3.5-2 1.3a8 8 0 004.2 4.2l1.3-2 3.5 1.5v3a1.5 1.5 0 01-1.5 1.5A12.5 12.5 0 011.5 3 1.5 1.5 0 013 1.5z" />
  </svg>
);
export const WhatsApp = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0012.04 2zm0 18.15h-.01a8.23 8.23 0 01-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 01-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 012.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48a.92.92 0 00-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
  </svg>
);
