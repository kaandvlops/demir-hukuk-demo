export type Language = "tr" | "fa" | "en";
export type MonochromeTone = "white" | "gray" | "black";

export const LANGUAGE_OPTIONS: {
  id: Language;
  label: string;
  nativeLabel: string;
  dir: "ltr" | "rtl";
}[] = [
  { id: "tr", label: "TR", nativeLabel: "Türkçe", dir: "ltr" },
  { id: "fa", label: "فارسی", nativeLabel: "فارسی", dir: "rtl" },
  { id: "en", label: "EN", nativeLabel: "English", dir: "ltr" },
];
