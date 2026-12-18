"use client";

import { MapPin, Navigation, TrainFront, Clock } from "lucide-react";
import { LAWYER_PROFILE } from "@/data/legalContent";
import type { DesignTheme } from "@/types/theme";

interface LeventMapPreviewProps {
  theme: DesignTheme;
}

export function LeventMapPreview({ theme }: LeventMapPreviewProps) {
  const isDark = theme === "dark";
  const rounded = theme === "modern" ? "rounded-xl overflow-hidden" : "";

  const palette = isDark
    ? {
        container: `border border-zinc-800 bg-[#141416] text-zinc-100 ${rounded}`,
        mapBg: "#0B0B0D",
        blockFill: "#161619",
        roadMain: "#27272A",
        roadStroke: "#A1A1AA",
        roadSub: "#1A1A1E",
        accent: "#FAFAFA",
        pinText: "#09090B",
        labelColor: "#A1A1AA",
        footerBg: "bg-[#141416] border-t border-zinc-800",
        btn: "border border-zinc-700 text-zinc-200 hover:bg-white hover:text-zinc-950",
      }
    : {
        container: `border border-zinc-200 bg-white text-zinc-900 ${rounded}`,
        mapBg: "#F4F4F5",
        blockFill: "#E4E4E7",
        roadMain: "#FFFFFF",
        roadStroke: "#18181B",
        roadSub: "#FAFAFA",
        accent: "#09090B",
        pinText: "#FFFFFF",
        labelColor: "#52525B",
        footerBg: "bg-white border-t border-zinc-200",
        btn: "border border-zinc-900 bg-zinc-950 text-white hover:bg-zinc-800",
      };

  return (
    <div className={palette.container}>
      <div className="relative h-52 w-full overflow-hidden">
        <svg
          viewBox="0 0 600 300"
          className="h-full w-full"
          role="img"
          aria-label="Demir Hukuk & Danışmanlık Levent Beşiktaş ofis konum haritası"
        >
          <rect width="600" height="300" fill={palette.mapBg} />
          <rect x="28" y="24" width="118" height="72" rx="2" fill={palette.blockFill} />
          <rect x="165" y="18" width="110" height="64" rx="2" fill={palette.blockFill} />
          <rect x="335" y="22" width="135" height="84" rx="2" fill={palette.blockFill} />
          <rect x="492" y="28" width="84" height="90" rx="2" fill={palette.blockFill} />
          <rect x="36" y="142" width="128" height="118" rx="2" fill={palette.blockFill} />
          <rect x="198" y="176" width="136" height="92" rx="2" fill={palette.blockFill} />
          <rect x="385" y="165" width="178" height="104" rx="2" fill={palette.blockFill} />

          <path d="M 0 116 L 600 132" stroke={palette.roadSub} strokeWidth="14" fill="none" />
          <path d="M 164 0 L 182 300" stroke={palette.roadSub} strokeWidth="12" fill="none" />
          <path d="M 476 0 L 456 300" stroke={palette.roadSub} strokeWidth="12" fill="none" />

          <path d="M 278 0 L 352 300" stroke={palette.roadMain} strokeWidth="26" fill="none" />
          <path
            d="M 278 0 L 352 300"
            stroke={palette.roadStroke}
            strokeWidth="1.2"
            strokeDasharray="6 6"
            opacity="0.55"
            fill="none"
          />

          <g transform="translate(274, 96)">
            <circle r="8" fill={palette.accent} />
            <text y="3" textAnchor="middle" fontSize="8" fontWeight="700" fill={palette.pinText}>
              M2
            </text>
            <text
              x="-14"
              y="3.5"
              textAnchor="end"
              fontSize="10"
              fontWeight="600"
              fill={palette.labelColor}
            >
              Levent Metro
            </text>
          </g>

          <text
            x="336"
            y="246"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.4"
            fill={palette.labelColor}
            transform="rotate(76 336 246)"
          >
            BÜYÜKDERE CD.
          </text>
          <text x="56" y="112" fontSize="9" letterSpacing="1" fill={palette.labelColor}>
            ESENTEPE / GAYRETTEPE
          </text>
          <text x="412" y="196" fontSize="9" letterSpacing="1" fill={palette.labelColor}>
            1. LEVENT • BEŞİKTAŞ
          </text>

          <g transform="translate(344, 134)">
            <circle r="18" fill={palette.accent} opacity="0.14" />
            <circle r="7" fill={palette.accent} />
            <rect
              x="16"
              y="-18"
              width="148"
              height="36"
              rx="2"
              fill={palette.mapBg}
              stroke={palette.accent}
              strokeWidth="1"
            />
            <text x="26" y="-3" fontSize="10" fontWeight="700" fill={palette.accent}>
              Demir Hukuk &amp; Danışmanlık
            </text>
            <text x="26" y="11" fontSize="9" fill={palette.labelColor}>
              Kanyon Ofis • Kat 14
            </text>
          </g>
        </svg>

        <div className="absolute left-3 top-3 flex items-center gap-1.5 bg-zinc-950/85 px-2.5 py-1 text-[11px] font-medium text-white">
          <MapPin className="h-3 w-3" />
          <span>Levent, Beşiktaş</span>
        </div>
      </div>

      <div className={`p-5 space-y-3 ${palette.footerBg}`}>
        <div className="space-y-1.5 text-xs leading-relaxed">
          <p className="font-medium">{LAWYER_PROFILE.fullAddress}</p>
          <p className="flex items-center gap-2 text-zinc-500">
            <TrainFront className="h-3.5 w-3.5 shrink-0" />
            <span>{LAWYER_PROFILE.metroInfo}</span>
          </p>
          <p className="flex items-center gap-2 text-zinc-500">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>{LAWYER_PROFILE.workingHours}</span>
          </p>
        </div>

        <a
          href={LAWYER_PROFILE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition-colors ${palette.btn} ${
            theme === "modern" ? "rounded-lg" : ""
          }`}
        >
          <Navigation className="h-3.5 w-3.5" />
          Google Haritalar&apos;da Aç
        </a>
      </div>
    </div>
  );
}
