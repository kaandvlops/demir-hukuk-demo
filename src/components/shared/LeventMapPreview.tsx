"use client";

import { MapPin, Navigation, TrainFront, Clock } from "lucide-react";
import { LAWYER_PROFILE } from "@/data/legalContent";
import type { DesignTheme } from "@/types/theme";

interface LeventMapPreviewProps {
  theme: DesignTheme;
}

export function LeventMapPreview({ theme }: LeventMapPreviewProps) {
  const palette = {
    classic: {
      container: "border border-[#C5A059]/35 bg-[#152038] text-[#F8F6F0]",
      mapBg: "#111B30",
      gridLine: "rgba(197, 160, 89, 0.14)",
      roadMain: "#243554",
      roadMainStroke: "#C5A059",
      roadSub: "#1A2945",
      blockFill: "#172540",
      accent: "#C5A059",
      pinText: "#0F172A",
      labelColor: "#CBD5E1",
      footerBg: "bg-[#0F172A] border-t border-[#C5A059]/25",
      btn: "border border-[#C5A059]/50 text-[#C5A059] hover:bg-[#C5A059] hover:text-[#0F172A]",
    },
    modern: {
      container:
        "border border-zinc-200 bg-white text-zinc-900 rounded-2xl overflow-hidden shadow-sm",
      mapBg: "#EEF2F0",
      gridLine: "rgba(6, 78, 59, 0.08)",
      roadMain: "#FFFFFF",
      roadMainStroke: "#064E3B",
      roadSub: "#F8FAF9",
      blockFill: "#E2E8E5",
      accent: "#064E3B",
      pinText: "#FFFFFF",
      labelColor: "#3F3F46",
      footerBg: "bg-white border-t border-zinc-200",
      btn: "bg-[#064E3B] text-white hover:bg-[#065F46] rounded-lg",
    },
    dark: {
      container: "border border-white/10 bg-[#141923] text-[#EAE6DF]",
      mapBg: "#0B0E14",
      gridLine: "rgba(212, 175, 55, 0.09)",
      roadMain: "#1B2230",
      roadMainStroke: "#D4AF37",
      roadSub: "#131822",
      blockFill: "#141A26",
      accent: "#D4AF37",
      pinText: "#0B0E14",
      labelColor: "#94A3B8",
      footerBg: "bg-[#141923] border-t border-white/10",
      btn: "border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0E14]",
    },
  }[theme];

  return (
    <div className={palette.container}>
      {/* Stylized Architectural Vector Map of Levent / Büyükdere Cd. */}
      <div className="relative h-56 w-full overflow-hidden sm:h-64">
        <svg
          viewBox="0 0 600 300"
          className="h-full w-full"
          role="img"
          aria-label="Demir Hukuk & Danışmanlık Levent Beşiktaş ofis konum haritası"
        >
          <rect width="600" height="300" fill={palette.mapBg} />

          {/* Urban architectural blocks */}
          <rect x="28" y="24" width="118" height="72" rx="4" fill={palette.blockFill} />
          <rect x="165" y="18" width="110" height="64" rx="4" fill={palette.blockFill} />
          <rect x="335" y="22" width="135" height="84" rx="4" fill={palette.blockFill} />
          <rect x="492" y="28" width="84" height="90" rx="4" fill={palette.blockFill} />
          <rect x="36" y="142" width="128" height="118" rx="4" fill={palette.blockFill} />
          <rect x="198" y="176" width="136" height="92" rx="4" fill={palette.blockFill} />
          <rect x="385" y="165" width="178" height="104" rx="4" fill={palette.blockFill} />

          {/* Secondary avenues */}
          <path
            d="M 0 116 L 600 132"
            stroke={palette.roadSub}
            strokeWidth="14"
            fill="none"
          />
          <path
            d="M 164 0 L 182 300"
            stroke={palette.roadSub}
            strokeWidth="12"
            fill="none"
          />
          <path
            d="M 476 0 L 456 300"
            stroke={palette.roadSub}
            strokeWidth="12"
            fill="none"
          />

          {/* Main Büyükdere Caddesi arterial axis */}
          <path
            d="M 278 0 L 352 300"
            stroke={palette.roadMain}
            strokeWidth="26"
            fill="none"
          />
          <path
            d="M 278 0 L 352 300"
            stroke={palette.roadMainStroke}
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.7"
            fill="none"
          />

          {/* M2 Metro Line */}
          <path
            d="M 258 0 L 332 300"
            stroke={palette.accent}
            strokeWidth="2"
            opacity="0.35"
            fill="none"
          />

          {/* M2 Levent Metro Station Marker */}
          <g transform="translate(274, 96)">
            <circle r="11" fill={palette.accent} opacity="0.2" />
            <circle r="7" fill={palette.accent} />
            <text
              y="3.5"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill={palette.pinText}
            >
              M2
            </text>
            <text
              x="-16"
              y="4"
              textAnchor="end"
              fontSize="10"
              fontWeight="600"
              fill={palette.labelColor}
            >
              Levent Metro
            </text>
          </g>

          {/* Road & District Labels */}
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
          <text
            x="56"
            y="112"
            fontSize="9.5"
            letterSpacing="1"
            fill={palette.labelColor}
            opacity="0.8"
          >
            ESENTEPE / GAYRETTEPE
          </text>
          <text
            x="412"
            y="196"
            fontSize="9.5"
            letterSpacing="1"
            fill={palette.labelColor}
            opacity="0.8"
          >
            1. LEVENT • BEŞİKTAŞ
          </text>

          {/* Office Location Pin — Kanyon Ofis */}
          <g transform="translate(344, 134)">
            <circle r="24" fill={palette.accent} opacity="0.16" />
            <circle r="14" fill={palette.accent} opacity="0.3" />
            <circle r="7.5" fill={palette.accent} />
            <rect
              x="16"
              y="-18"
              width="148"
              height="36"
              rx="4"
              fill={palette.mapBg}
              stroke={palette.accent}
              strokeWidth="1"
            />
            <text
              x="26"
              y="-3"
              fontSize="10.5"
              fontWeight="700"
              fill={palette.accent}
            >
              Demir Hukuk &amp; Danışmanlık
            </text>
            <text
              x="26"
              y="11"
              fontSize="9"
              fill={palette.labelColor}
            >
              Kanyon Ofis • Kat 14
            </text>
          </g>
        </svg>

        {/* Top-left floating coordinate badge */}
        <div className="absolute left-3 top-3 flex items-center gap-1.5 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Levent, Beşiktaş / İstanbul</span>
        </div>
      </div>

      {/* Office Directions Footer */}
      <div className={`p-5 space-y-3.5 ${palette.footerBg}`}>
        <div className="space-y-1.5 text-xs leading-relaxed opacity-90">
          <p className="font-medium">{LAWYER_PROFILE.fullAddress}</p>
          <p className="flex items-center gap-2 opacity-80">
            <TrainFront className="h-3.5 w-3.5 shrink-0" />
            <span>{LAWYER_PROFILE.metroInfo}</span>
          </p>
          <p className="flex items-center gap-2 opacity-80">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>{LAWYER_PROFILE.workingHours}</span>
          </p>
        </div>

        <a
          href={LAWYER_PROFILE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition-colors ${palette.btn}`}
        >
          <Navigation className="h-3.5 w-3.5" />
          Google Haritalar&apos;da Yol Tarifi Al
        </a>
      </div>
    </div>
  );
}
