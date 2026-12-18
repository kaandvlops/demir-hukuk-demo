"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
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
      className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)]"
      aria-label="Tasarım Konsepti Seçici"
    >
      {collapsed ? (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-2 border border-zinc-700 bg-zinc-950/95 px-3.5 py-2 text-xs font-medium text-white shadow-lg hover:bg-zinc-900 transition-colors"
        >
          <span>Tema: {currentMeta.label}</span>
          <ChevronUp className="h-3.5 w-3.5 text-zinc-400" />
        </button>
      ) : (
        <div className="border border-zinc-800 bg-zinc-950/95 p-1.5 text-white shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 px-2 pb-1.5 pt-0.5 text-[10px] uppercase tracking-widest text-zinc-400">
            <span>Tasarım Seçici</span>
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              aria-label="Seçiciyi küçült"
            >
              <span>Gizle</span>
              <ChevronDown className="h-3 w-3" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            {THEME_OPTIONS.map((option) => {
              const isActive = option.id === activeTheme;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangeTheme(option.id)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-white text-zinc-950"
                      : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-zinc-500"
                    style={{ backgroundColor: option.swatches[0] }}
                  />
                  <span className="sm:hidden">{option.shortLabel}</span>
                  <span className="hidden sm:inline">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
