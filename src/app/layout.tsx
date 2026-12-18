import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Inter,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Av. Kerem Demir | Demir Hukuk & Danışmanlık — Levent, İstanbul",
  description:
    "İstanbul Barosu'na kayıtlı Av. Kerem Demir tarafından Levent/Beşiktaş merkezli olarak yürütülen Demir Hukuk & Danışmanlık bürosu; aile, ceza, iş, gayrimenkul, ticaret ve miras hukuku alanlarında bilgilendirici rehberler ve hukuki temsil sunar.",
  keywords: [
    "İstanbul Avukat",
    "Levent Hukuk Bürosu",
    "Beşiktaş Avukat",
    "Demir Hukuk Danışmanlık",
    "Kira Tespit Davası",
    "İşe İade Davası",
    "Anlaşmalı Boşanma",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden selection:bg-[#C5A059]/25">
        {children}
      </body>
    </html>
  );
}
