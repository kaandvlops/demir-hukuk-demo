"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  Plus,
  Minus,
  Menu,
  X,
  Clock,
  GraduationCap,
  Check,
} from "lucide-react";
import {
  LAWYER_PROFILE,
  TRUST_CREDENTIALS,
  PRACTICE_AREAS,
  LEGAL_PROCESS_STEPS,
  LEGAL_ARTICLES,
  FAQ_ITEMS,
  type LegalArticle,
} from "@/data/legalContent";
import { PracticeIcon } from "@/components/shared/PracticeIcon";
import { ConsultationForm } from "@/components/shared/ConsultationForm";
import { LeventMapPreview } from "@/components/shared/LeventMapPreview";

interface ModernLayoutProps {
  onOpenArticle: (article: LegalArticle) => void;
  preselectedTopic?: string;
}

const NAV_LINKS = [
  { href: "#calisma-alanlari", label: "Uzmanlıklar" },
  { href: "#hakkimda", label: "Hakkımda" },
  { href: "#surec", label: "Süreç" },
  { href: "#makaleler", label: "Rehberler" },
  { href: "#sss", label: "SSS" },
  { href: "#iletisim", label: "İletişim" },
];

const reveal = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ModernLayout({
  onOpenArticle,
  preselectedTopic,
}: ModernLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const [featuredArticle, ...otherArticles] = LEGAL_ARTICLES;

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-modern-sans">
      {/* Minimalist Clean Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B] text-sm font-bold tracking-tight text-white">
              {LAWYER_PROFILE.monogram}
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-zinc-900 sm:text-base">
                {LAWYER_PROFILE.firmName}
              </p>
              <p className="text-[11px] font-medium text-zinc-500">
                {LAWYER_PROFILE.fullName} • İstanbul Barosu
              </p>
            </div>
          </a>

          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Ana Menü"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-600 hover:text-[#064E3B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={LAWYER_PROFILE.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-[#F4F4F5] px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-zinc-300 hover:bg-zinc-200/60 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#064E3B]" />
              {LAWYER_PROFILE.phoneDisplay}
            </a>
            <a
              href="#iletisim"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065F46] transition-colors"
            >
              Ön Görüşme
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden rounded-xl border border-zinc-200 p-2 text-zinc-800 hover:bg-zinc-100"
            aria-label="Menüyü aç veya kapat"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-zinc-200 bg-white lg:hidden"
            >
              <div className="flex flex-col space-y-1 px-4 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-[#F4F4F5] hover:text-[#064E3B]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="grid grid-cols-2 gap-2 pt-3">
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-[#F4F4F5] py-2.5 text-xs font-semibold text-zinc-900"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#064E3B]" />
                    Ara
                  </a>
                  <a
                    href="#iletisim"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-[#064E3B] py-2.5 text-xs font-semibold text-white"
                  >
                    Randevu Al
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* HERO — Airy Asymmetric Light-Filled Split */}
        <section className="pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Content */}
              <div className="space-y-7 lg:col-span-6">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064E3B]"
                >
                  {LAWYER_PROFILE.barAssociation} • Sicil{" "}
                  {LAWYER_PROFILE.barRegistryNo} • Levent, Beşiktaş
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.06 }}
                  className="text-3xl font-extrabold leading-[1.12] tracking-tight text-zinc-900 sm:text-5xl lg:text-[54px]"
                >
                  Anlaşılır, şeffaf ve erişilebilir hukuki süreç yönetimi.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12 }}
                  className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg"
                >
                  {LAWYER_PROFILE.fullName} yönetimindeki{" "}
                  {LAWYER_PROFILE.firmName}; aile, iş, gayrimenkul, ceza,
                  ticaret ve miras hukuku uyuşmazlıklarında karmaşık prosedürleri
                  yalınlaştırarak haklarınızı mevzuat çerçevesinde savunur.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.18 }}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <a
                    href="#iletisim"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#065F46] transition-colors"
                  >
                    Ön Görüşme Randevusu Al
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-800 hover:bg-[#F4F4F5] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#064E3B]" />
                    Doğrudan Ara
                  </a>
                </motion.div>

                {/* Inline Minimalist Trust Row */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.28 }}
                  className="grid grid-cols-3 gap-4 border-t border-zinc-200 pt-6"
                >
                  <div>
                    <p className="text-lg font-bold text-zinc-900 sm:text-xl">
                      12+ Yıl
                    </p>
                    <p className="text-xs text-zinc-500">Mesleki Tecrübe</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-zinc-900 sm:text-xl">
                      İÜ Hukuk
                    </p>
                    <p className="text-xs text-zinc-500">GSÜ Özel Hukuk YL</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-zinc-900 sm:text-xl">
                      Levent
                    </p>
                    <p className="text-xs text-zinc-500">Yüz Yüze &amp; Online</p>
                  </div>
                </motion.div>
              </div>

              {/* Right Visual — Daylight Architectural Office */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.14 }}
                className="lg:col-span-6"
              >
                <div className="relative overflow-hidden rounded-3xl bg-[#F4F4F5] border border-zinc-200/80">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/law-office-modern.jpg"
                      alt="Demir Hukuk & Danışmanlık Levent aydınlık ofis toplantı salonu"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 border-t border-zinc-200 bg-white p-5 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#064E3B]" />
                      <div>
                        <p className="text-xs font-bold text-zinc-900">
                          Kanyon Ofis • Levent
                        </p>
                        <p className="text-xs text-zinc-500">
                          M2 Metro çıkışına 2 dk yürüme
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#064E3B]" />
                      <div>
                        <p className="text-xs font-bold text-zinc-900">
                          Hafta İçi 09:00 – 18:30
                        </p>
                        <p className="text-xs text-zinc-500">
                          Randevulu ön değerlendirme
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TRUST CREDENTIALS STRIP */}
        <section className="border-y border-zinc-200 bg-[#F4F4F5]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {TRUST_CREDENTIALS.map((cred) => (
              <div
                key={cred.label}
                className="rounded-2xl bg-white p-5 border border-zinc-200/70"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#064E3B]">
                  {cred.label}
                </p>
                <p className="mt-1.5 text-base font-bold text-zinc-900">
                  {cred.value}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">{cred.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRACTICE AREAS — Genuine Asymmetric 12-Column Bento Grid */}
        <section id="calisma-alanlari" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
            >
              <div className="max-w-xl space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064E3B]">
                  Çalışma Alanları
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                  Hangi hukuki alanlarda yanınızdayız?
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-600">
                Her hukuk dalı kendine özgü usul ve süre kuralları gerektirir.
                Aşağıdaki alanlarda dava, arabuluculuk ve danışmanlık süreçleri
                yürütülmektedir.
              </p>
            </motion.div>

            {/* BENTO GRID */}
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
              {/* Card 01: Wide Featured Bento (7 cols) */}
              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="md:col-span-6 lg:col-span-7 flex flex-col justify-between rounded-3xl border border-zinc-200 bg-[#F4F4F5] p-7 sm:p-8 transition-all hover:border-[#064E3B]/40"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-7 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#064E3B] shadow-xs">
                        <PracticeIcon name={PRACTICE_AREAS[0].icon} />
                      </span>
                      <span className="text-xs font-semibold text-zinc-500">
                        {PRACTICE_AREAS[0].statute}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-zinc-900">
                      {PRACTICE_AREAS[0].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">
                      {PRACTICE_AREAS[0].summary}
                    </p>
                  </div>
                  <div className="sm:col-span-5 flex flex-col justify-center rounded-2xl bg-white p-5 border border-zinc-200/70">
                    <ul className="space-y-2.5 text-xs leading-relaxed text-zinc-700">
                      {PRACTICE_AREAS[0].highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#064E3B]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Card 02: Deep Emerald Contrast Bento (5 cols) */}
              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="md:col-span-6 lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#064E3B] p-7 sm:p-8 text-white"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                      <PracticeIcon name={PRACTICE_AREAS[1].icon} />
                    </span>
                    <span className="text-xs font-medium text-emerald-200">
                      {PRACTICE_AREAS[1].statute}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">
                    {PRACTICE_AREAS[1].title}
                  </h3>
                  <p className="text-sm leading-relaxed text-emerald-100/90">
                    {PRACTICE_AREAS[1].summary}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-xs text-emerald-50">
                  {PRACTICE_AREAS[1].highlights.slice(0, 3).map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Cards 03, 04, 05: Three Equal 4-col Bento Cards */}
              {PRACTICE_AREAS.slice(2, 5).map((area) => (
                <motion.div
                  key={area.id}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className="md:col-span-3 lg:col-span-4 flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-7 transition-all hover:border-[#064E3B]/40 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F4F5] text-[#064E3B]">
                        <PracticeIcon name={area.icon} />
                      </span>
                      <span className="text-xs font-bold text-zinc-400">
                        {area.number}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold tracking-tight text-zinc-900">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {area.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-600">
                      {area.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#064E3B]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}

              {/* Card 06: Full-Width Horizontal Bento Bar (12 cols) */}
              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="md:col-span-6 lg:col-span-12 rounded-3xl border border-zinc-200 bg-[#F4F4F5] p-7 sm:p-8"
              >
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  <div className="space-y-2.5 lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#064E3B]">
                        <PracticeIcon name={PRACTICE_AREAS[5].icon} />
                      </span>
                      <span className="text-xs font-semibold text-zinc-500">
                        {PRACTICE_AREAS[5].statute}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-zinc-900">
                      {PRACTICE_AREAS[5].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">
                      {PRACTICE_AREAS[5].summary}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5">
                    {PRACTICE_AREAS[5].highlights.map((h, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 rounded-xl bg-white p-3.5 text-xs font-medium text-zinc-700 border border-zinc-200/70"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#064E3B]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                  <div className="lg:col-span-2 flex lg:justify-end">
                    <a
                      href="#iletisim"
                      className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-xs font-semibold text-white hover:bg-[#064E3B] transition-colors"
                    >
                      Bilgi Al
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION — Minimalist Asymmetric Editorial Card */}
        <section id="hakkimda" className="py-8 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#F4F4F5] p-6 sm:p-10 lg:p-14 border border-zinc-200/80">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl bg-zinc-200 aspect-[3/4]">
                    <Image
                      src="/images/lawyer-portrait.jpg"
                      alt="Av. Kerem Demir portresi"
                      fill
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="space-y-6 lg:col-span-7">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064E3B]">
                      Kurucu Hakkında
                    </p>
                    <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                      {LAWYER_PROFILE.fullName}
                    </h2>
                    <p className="text-sm font-medium text-zinc-500">
                      {LAWYER_PROFILE.barAssociation} • Sicil No:{" "}
                      {LAWYER_PROFILE.barRegistryNo} • 12+ Yıl Mesleki Deneyim
                    </p>
                  </div>

                  <div className="space-y-4 text-sm leading-7 text-zinc-700 sm:text-[15px]">
                    {LAWYER_PROFILE.bioParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                    {LAWYER_PROFILE.education.map((edu, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-white p-4 border border-zinc-200/80 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#064E3B]">
                          <span>{edu.period}</span>
                          <GraduationCap className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-xs font-bold leading-snug text-zinc-900">
                          {edu.institution}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {edu.degree}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEGAL PROCESS — Clean Stepped Flow */}
        <section id="surec" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="max-w-2xl space-y-2.5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064E3B]">
                Adım Adım Yol Haritası
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                Hukuki Süreç Nasıl İşler?
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                Sürecin başında neyle karşılaşacağınızı bilmeniz için tüm
                aşamalarda ölçülebilir ve açık bir iletişim modeli uygularız.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {LEGAL_PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.06 }}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center rounded-lg bg-[#064E3B]/10 px-2.5 py-1 text-xs font-bold text-[#064E3B]">
                        Adım {step.number}
                      </span>
                      <span className="text-xs font-medium text-zinc-400">
                        {step.duration}
                      </span>
                    </div>
                    <div className="mt-4 h-1 w-full rounded-full bg-zinc-100 overflow-hidden">
                      <div
                        className="h-full bg-[#064E3B] rounded-full"
                        style={{ width: `${(idx + 1) * 25}%` }}
                      />
                    </div>
                    <h3 className="mt-5 text-lg font-bold tracking-tight text-zinc-900">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {step.description}
                    </p>
                  </div>
                  <p className="mt-5 rounded-xl bg-[#F4F4F5] px-3.5 py-2.5 text-xs font-medium text-zinc-700">
                    {step.deliverable}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO LEGAL ARTICLES — Featured + Minimalist Grid */}
        <section
          id="makaleler"
          className="border-y border-zinc-200 bg-[#F4F4F5] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064E3B]">
                  Hukuki Rehberler &amp; Makaleler
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                  Güncel Mevzuat ve Uygulama Notları
                </h2>
              </div>
              <p className="text-xs text-zinc-500">
                Detaylı okumak için herhangi bir rehbere tıklayın.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Featured Article (5 cols) */}
              <article
                onClick={() => onOpenArticle(featuredArticle)}
                className="group cursor-pointer lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#064E3B] p-7 sm:p-8 text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-emerald-200">
                    <span className="rounded-full bg-white/10 px-3 py-1 font-medium">
                      {featuredArticle.category}
                    </span>
                    <span>{featuredArticle.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                    {featuredArticle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-emerald-100/90">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5 text-xs">
                  <span className="text-emerald-200">
                    {featuredArticle.statuteRef} • {featuredArticle.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    Oku
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>

              {/* Other 3 Articles Stacked/Grid (7 cols) */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                {otherArticles.map((article) => (
                  <article
                    key={article.id}
                    onClick={() => onOpenArticle(article)}
                    className="group cursor-pointer flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:border-[#064E3B]/50 hover:shadow-sm sm:flex-row sm:items-center sm:gap-6"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-[#064E3B]">
                          {article.category}
                        </span>
                        <span className="text-zinc-400">•</span>
                        <span className="text-zinc-500">
                          {article.statuteRef}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold tracking-tight text-zinc-900 group-hover:text-[#064E3B] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-zinc-600 line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 flex shrink-0 items-center justify-between sm:mt-0 sm:flex-col sm:items-end sm:gap-3">
                      <span className="text-[11px] font-medium text-zinc-400">
                        {article.readTime}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F4F5] text-zinc-800 group-hover:bg-[#064E3B] group-hover:text-white transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ — Split Sticky Sidebar + Clean Accordion */}
        <section id="sss" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-5">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064E3B]">
                    Sıkça Sorulan Sorular
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900">
                    Süreç öncesi bilmeniz gerekenler
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    Randevu, vekâletname, arabuluculuk ve ücretlendirme esasları
                    hakkında temel yanıtlar.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-[#F4F4F5] p-5 space-y-3">
                  <p className="text-xs font-bold text-zinc-900">
                    Farklı bir sorunuz mu var?
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-600">
                    Mesai saatleri içinde ofis hattımızdan sekreteryamıza
                    doğrudan ulaşabilirsiniz.
                  </p>
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#064E3B] hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {LAWYER_PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-3">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? "border-[#064E3B]/40 bg-[#F4F4F5]/60"
                          : "border-zinc-200 bg-white"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                      >
                        <span className="text-sm font-bold text-zinc-900 sm:text-base">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            isOpen
                              ? "bg-[#064E3B] text-white"
                              : "bg-[#F4F4F5] text-zinc-700"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-5 text-sm leading-7 text-zinc-600 sm:px-6">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & MAP HUB */}
        <section
          id="iletisim"
          className="border-t border-zinc-200 bg-[#F4F4F5] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064E3B]">
                Hızlı İletişim &amp; Ön Görüşme
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                Randevunuzu kolayca planlayın
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600">
                Formu doldurarak ön görüşme talep edebilir veya tek tıkla ofis
                hattımızı arayabilirsiniz.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4 hover:border-[#064E3B] transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B]/10 text-[#064E3B]">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold text-zinc-500">
                          Telefon
                        </p>
                        <p className="text-sm font-bold text-zinc-900">
                          {LAWYER_PROFILE.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                  </a>

                  <a
                    href={LAWYER_PROFILE.emailHref}
                    className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4 hover:border-[#064E3B] transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B]/10 text-[#064E3B]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold text-zinc-500">
                          E-posta
                        </p>
                        <p className="text-sm font-bold text-zinc-900">
                          {LAWYER_PROFILE.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                  </a>
                </div>

                <LeventMapPreview theme="modern" />
              </div>

              <div className="lg:col-span-7">
                <ConsultationForm
                  theme="modern"
                  preselectedTopic={preselectedTopic}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MODERN MINIMALIST FOOTER */}
      <footer className="border-t border-zinc-200 bg-white pt-12 pb-32 text-zinc-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#064E3B] text-xs font-bold text-white">
                {LAWYER_PROFILE.monogram}
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900">
                  {LAWYER_PROFILE.firmName}
                </p>
                <p className="text-xs text-zinc-500">
                  {LAWYER_PROFILE.fullName} • {LAWYER_PROFILE.barAssociation}{" "}
                  Sicil: {LAWYER_PROFILE.barRegistryNo}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-5 text-xs font-medium text-zinc-600">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#064E3B] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 text-xs leading-relaxed text-zinc-500">
            <p>{LAWYER_PROFILE.tbbDisclaimer}</p>
            <p className="text-zinc-400">
              © 2026 {LAWYER_PROFILE.firmName} • {LAWYER_PROFILE.fullAddress}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
