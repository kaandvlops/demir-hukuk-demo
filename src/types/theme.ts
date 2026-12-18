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
    label: "Beyaz & Siyah",
    shortLabel: "Beyaz",
    subtitle: "Editoryal Kurumsal • Beyaz, Siyah & İnce Gri",
    swatches: ["#FFFFFF", "#E4E4E7", "#0A0A0A"],
  },
  {
    id: "modern",
    code: "02",
    label: "Gri & Beyaz",
    shortLabel: "Gri",
    subtitle: "Minimalist Sade • Açık Gri, Beyaz & Antrasit",
    swatches: ["#F4F4F5", "#FFFFFF", "#18181B"],
  },
  {
    id: "dark",
    code: "03",
    label: "Siyah & Gri",
    shortLabel: "Siyah",
    subtitle: "Koyu Monokrom • Mat Siyah, Kömür & Gümüş Gri",
    swatches: ["#0A0A0A", "#27272A", "#F4F4F5"],
  },
];
