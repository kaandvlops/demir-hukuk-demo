"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { THEME_OPTIONS, type DesignTheme } from "@/types/theme";

interface DemoSwitcherProps {
  activeTheme: DesignTheme;
  onChangeTheme: (theme: DesignTheme) => void;
}

export function DemoSwitcher({
  activeTheme,
  onChangeTheme,
}: DemoSwitcherProps) {
  const [collapsed, setCollapsed] = useState(false);

  const currentMeta =
    THEME_OPTIONS.find((item) => item.id === activeTheme) ?? THEME_OPTIONS[0];

  return (
    <div
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 px-3 w-full max-w-2xl pointer-events-none"
      aria-label="Tasarım Konsepti Seçici"
    >
      <div className="pointer-events-auto mx-auto flex flex-col items-center">
        <AnimatePresence mode="wait">
          {collapsed ? (
            <motion.button
              key="collapsed"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              type="button"
              onClick={() => setCollapsed(false)}
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-slate-950/92 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-xl hover:bg-slate-900 transition-colors"
            >
              <Palette className="h-4 w-4 text-[#C5A059]" />
              <span>
                Tasarım Seçici:{" "}
                <strong className="text-[#C5A059]">{currentMeta.label}</strong>
              </span>
              <ChevronUp className="h-3.5 w-3.5 opacity-75" />
            </motion.button>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              className="w-full rounded-2xl border border-white/15 bg-slate-950/92 p-2 text-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              {/* Top mini label bar */}
              <div className="flex items-center justify-between px-2.5 pb-1.5 pt-0.5 text-[11px] text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span className="font-medium text-white">
                    Sunum Modu — Tasarım Seçici
                  </span>
                  <span className="hidden sm:inline text-slate-400">
                    • {currentMeta.subtitle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCollapsed(true)}
                  className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
                  aria-label="Seçiciyi küçült"
                >
                  <span className="hidden sm:inline">Gizle</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* 3 Concept Switcher Buttons */}
              <div className="grid grid-cols-3 gap-1.5">
                {THEME_OPTIONS.map((option) => {
                  const isActive = option.id === activeTheme;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onChangeTheme(option.id)}
                      aria-pressed={isActive}
                      className={`relative flex flex-col items-start rounded-xl px-2.5 py-2 text-left transition-colors sm:px-3.5 sm:py-2.5 ${
                        isActive
                          ? "text-white"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-demo-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-xl border border-[#C5A059]/60 bg-white/12"
                        />
                      )}
                      <div className="relative z-10 flex w-full items-center justify-between gap-1.5">
                        <span className="text-[10px] font-semibold tracking-wider text-[#C5A059]">
                          {option.code}
                        </span>
                        <span className="flex items-center gap-1">
                          {option.swatches.map((hex, i) => (
                            <span
                              key={i}
                              className="h-2.5 w-2.5 rounded-full border border-white/25"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </span>
                      </div>
                      <span className="relative z-10 mt-1 text-xs font-semibold leading-tight sm:hidden">
                        {option.shortLabel}
                      </span>
                      <span className="relative z-10 mt-1 hidden text-xs font-semibold leading-tight sm:inline">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
