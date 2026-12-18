import type { Metadata } from "next";
import {
  Playfair_Display,
  Inter,
  Vazirmatn,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kazım Dehghan | Mizan Hukuk & Danışmanlık — دفتر حقوقی میزان",
  description:
    "İstanbul Üniversitesi Milletlerarası Özel Hukuk Yüksek Lisans mezunu Kazım Dehghan — Türkiye ve İran arasında yabancılar hukuku, gayrimenkul, uluslararası ticaret ve aile hukuku alanlarında hukuki danışmanlık.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${inter.variable} ${vazirmatn.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden selection:bg-zinc-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
