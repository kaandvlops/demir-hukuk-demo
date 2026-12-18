"use client";

import type { Language } from "@/types/theme";

interface FlagProps {
  className?: string;
}

export function TurkeyFlag({ className = "h-3.5 w-5" }: FlagProps) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={`shrink-0 rounded-[2px] border border-black/10 ${className}`}
      aria-hidden="true"
    >
      <rect width="30" height="20" fill="#E30A17" />
      <circle cx="11.5" cy="10" r="5" fill="#FFFFFF" />
      <circle cx="12.8" cy="10" r="4" fill="#E30A17" />
      <polygon
        fill="#FFFFFF"
        points="17.2,10 19.3,10.7 18,8.9 18,11.1 19.3,9.3"
      />
    </svg>
  );
}

export function IranFlag({ className = "h-3.5 w-5" }: FlagProps) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={`shrink-0 rounded-[2px] border border-black/10 ${className}`}
      aria-hidden="true"
    >
      <rect width="30" height="6.67" y="0" fill="#239F40" />
      <rect width="30" height="6.67" y="6.67" fill="#FFFFFF" />
      <rect width="30" height="6.67" y="13.33" fill="#DA0000" />
      <circle cx="15" cy="10" r="1.9" fill="none" stroke="#DA0000" strokeWidth="0.9" />
      <path d="M15 7.9 V12.1" stroke="#DA0000" strokeWidth="0.8" />
    </svg>
  );
}

export function UkFlag({ className = "h-3.5 w-5" }: FlagProps) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={`shrink-0 rounded-[2px] border border-black/10 ${className}`}
      aria-hidden="true"
    >
      <rect width="30" height="20" fill="#012169" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.8" />
      <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.5" />
    </svg>
  );
}

export function LanguageFlag({
  lang,
  className,
}: {
  lang: Language;
  className?: string;
}) {
  if (lang === "tr") return <TurkeyFlag className={className} />;
  if (lang === "fa") return <IranFlag className={className} />;
  return <UkFlag className={className} />;
}
