export type DesignTheme = "classic" | "modern" | "dark";

export interface ThemeOption {
  id: DesignTheme;
  code: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  swatches: [string, string, string];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "classic",
    code: "01",
    label: "Klasik & Prestijli",
    shortLabel: "Klasik",
    subtitle: "Geleneksel Güven • Lacivert & Pirinç",
    swatches: ["#0F172A", "#C5A059", "#F8F6F0"],
  },
  {
    id: "modern",
    code: "02",
    label: "Modern & Minimalist",
    shortLabel: "Modern",
    subtitle: "Aydınlık & Erişilebilir • Beyaz & Zümrüt",
    swatches: ["#FFFFFF", "#064E3B", "#F4F4F5"],
  },
  {
    id: "dark",
    code: "03",
    label: "Koyu & Otoriter",
    shortLabel: "Otoriter",
    subtitle: "Üst Segment Butik • Obsidyen & Bronz",
    swatches: ["#0B0E14", "#D4AF37", "#141923"],
  },
];
