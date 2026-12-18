"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Sun, Contrast, Moon } from "lucide-react";
import {
  LANGUAGE_OPTIONS,
  type Language,
  type MonochromeTone,
} from "@/types/theme";
import { LanguageFlag } from "@/components/CountryFlags";

interface LanguageDropdownProps {
  lang: Language;
  isDark: boolean;
  onChange: (lang: Language) => void;
}

export function LanguageDropdown({
  lang,
  isDark,
  onChange,
}: LanguageDropdownProps) {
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
        className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium transition-colors ${
          isDark
            ? "border-zinc-800 bg-[#111113] text-zinc-200 hover:border-zinc-600"
            : "border-zinc-300 bg-white text-zinc-900 hover:border-zinc-900"
        }`}
      >
        <LanguageFlag lang={current.id} className="h-3 w-4.5" />
        <span className="uppercase">{current.id}</span>
        <ChevronDown
          className={`h-3 w-3 opacity-60 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={`absolute end-0 top-full z-50 mt-1.5 min-w-[148px] border py-1 shadow-lg ${
            isDark
              ? "border-zinc-800 bg-[#111113] text-zinc-200"
              : "border-zinc-200 bg-white text-zinc-900"
          }`}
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
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-xs transition-colors ${
                  active
                    ? isDark
                      ? "bg-zinc-800 text-white font-medium"
                      : "bg-zinc-100 text-zinc-950 font-medium"
                    : isDark
                    ? "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <LanguageFlag lang={option.id} className="h-3 w-4.5" />
                  <span className={option.id === "fa" ? "font-persian" : ""}>
                    {option.nativeLabel}
                  </span>
                </span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface ToneDropdownProps {
  tone: MonochromeTone;
  toneLabels: Record<MonochromeTone, string>;
  switcherLabel: string;
  isDark: boolean;
  onChange: (tone: MonochromeTone) => void;
}

const TONE_KEYS: MonochromeTone[] = ["white", "gray", "black"];

function ToneGlyph({ tone }: { tone: MonochromeTone }) {
  if (tone === "white") return <Sun className="h-3.5 w-3.5" strokeWidth={1.6} />;
  if (tone === "gray")
    return <Contrast className="h-3.5 w-3.5" strokeWidth={1.6} />;
  return <Moon className="h-3.5 w-3.5" strokeWidth={1.6} />;
}

export function ToneDropdown({
  tone,
  toneLabels,
  switcherLabel,
  isDark,
  onChange,
}: ToneDropdownProps) {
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

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={switcherLabel}
        title={`${switcherLabel}: ${toneLabels[tone]}`}
        className={`inline-flex items-center justify-center border p-1.5 transition-colors ${
          isDark
            ? "border-zinc-800 bg-[#111113] text-zinc-300 hover:border-zinc-600 hover:text-white"
            : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-900 hover:text-zinc-950"
        }`}
      >
        <ToneGlyph tone={tone} />
      </button>

      {open && (
        <div
          role="listbox"
          className={`absolute end-0 top-full z-50 mt-1.5 min-w-[132px] border py-1 shadow-lg ${
            isDark
              ? "border-zinc-800 bg-[#111113] text-zinc-200"
              : "border-zinc-200 bg-white text-zinc-900"
          }`}
        >
          <p className="px-3 py-1 text-[10px] uppercase tracking-wider text-zinc-500">
            {switcherLabel}
          </p>
          {TONE_KEYS.map((key) => {
            const active = key === tone;
            return (
              <button
                key={key}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(key);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-xs transition-colors ${
                  active
                    ? isDark
                      ? "bg-zinc-800 text-white font-medium"
                      : "bg-zinc-100 text-zinc-950 font-medium"
                    : isDark
                    ? "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <ToneGlyph tone={key} />
                  <span>{toneLabels[key]}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
