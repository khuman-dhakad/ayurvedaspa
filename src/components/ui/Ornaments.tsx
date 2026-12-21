import React from "react";

export function GoldHairline({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gold/40" />
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none" className="shrink-0 text-gold">
        <path
          d="M14 2C11.2 5.4 9.6 8.3 9.6 10.6C9.6 12.8 11.6 14 14 14C16.4 14 18.4 12.8 18.4 10.6C18.4 8.3 16.8 5.4 14 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M14 5V14" stroke="currentColor" strokeWidth="1" />
        <circle cx="4" cy="8" r="1.2" fill="currentColor" opacity="0.65" />
        <circle cx="24" cy="8" r="1.2" fill="currentColor" opacity="0.65" />
      </svg>
      <span className="h-px flex-1 bg-gold/40" />
    </div>
  );
}

export function LeafAccent({ className = "" }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M16.5 3.5C10.5 3.5 4.5 7.2 4.5 14.5C11.8 14.5 16.5 9.5 16.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 16.5C6.5 13.5 10 10.2 14.5 6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MandalaCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      width="160"
      height="160"
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="160" cy="0" r="140" stroke="currentColor" strokeWidth="0.75" opacity="0.25" />
      <circle cx="160" cy="0" r="105" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
      <circle cx="160" cy="0" r="70" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
      <path
        d="M20 0A140 140 0 0 0 160 140M55 0A105 105 0 0 0 160 105"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="3 5"
        opacity="0.35"
      />
    </svg>
  );
}
