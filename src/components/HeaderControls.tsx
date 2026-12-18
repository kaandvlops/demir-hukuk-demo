"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { LANGUAGE_OPTIONS, type Language } from "@/types/theme";
import { LanguageFlag } from "@/components/CountryFlags";

interface LanguageDropdownProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

export function LanguageDropdown({ lang, onChange }: LanguageDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const current =
    LANGUAGE_OPTIONS.find((item) => item.id === lang) ?? LANGUAGE_OPTIONS[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Dil seçimi / Language"
        className="inline-flex h-10 items-center gap-2 border border-zinc-300 bg-white px-3 text-sm font-medium text-zinc-900 hover:border-zinc-900 transition-colors"
      >
        <LanguageFlag lang={current.id} className="h-3.5 w-5" />
        <span className="uppercase">{current.id}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-zinc-600 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute end-0 top-full z-50 mt-2 min-w-[164px] border border-zinc-200 bg-white py-1.5 text-zinc-900 shadow-lg"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const active = option.id === lang;
            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-zinc-100 text-zinc-950 font-semibold"
                    : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <LanguageFlag lang={option.id} className="h-3.5 w-5" />
                  <span className={option.id === "fa" ? "font-persian" : ""}>
                    {option.nativeLabel}
                  </span>
                </span>
                {active && <Check className="h-4 w-4 shrink-0 text-zinc-950" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
