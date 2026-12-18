"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Clock,
  BookOpen,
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

interface DarkAuthorityLayoutProps {
  onOpenArticle: (article: LegalArticle) => void;
  preselectedTopic?: string;
}

const NAV_LINKS = [
  { href: "#calisma-alanlari", label: "Uzmanlıklar" },
  { href: "#hakkimda", label: "Kurucu" },
  { href: "#surec", label: "Metodoloji" },
  { href: "#makaleler", label: "Yayınlar" },
  { href: "#sss", label: "SSS" },
  { href: "#iletisim", label: "İletişim" },
];

const slowReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function DarkAuthorityLayout({
  onOpenArticle,
  preselectedTopic,
}: DarkAuthorityLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="min-h-screen bg-[#0B0E14] text-[#EAE6DF] font-clean-sans">
      {/* Executive Minimalist Obsidian Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0E14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0">
            <span className="font-editorial-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#D4AF37] shrink-0">
              {LAWYER_PROFILE.monogram}
            </span>
            <span className="h-6 w-px bg-white/15 shrink-0" />
            <div className="min-w-0">
              <p className="font-editorial-serif text-base font-medium tracking-wider text-[#F4F1EA] sm:text-xl leading-none truncate">
                {LAWYER_PROFILE.firmName}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-slate-400 truncate">
                {LAWYER_PROFILE.fullName} • Levent
              </p>
            </div>
          </a>

          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Ana Menü"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-300 hover:text-[#D4AF37] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={LAWYER_PROFILE.phoneHref}
              className="text-xs font-medium tracking-wider text-slate-300 hover:text-[#D4AF37] transition-colors"
            >
              {LAWYER_PROFILE.phoneDisplay}
            </a>
            <a
              href="#iletisim"
              className="border border-[#D4AF37]/70 bg-[#D4AF37]/10 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0E14] transition-colors"
            >
              Ön Görüşme
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden border border-white/15 p-2 text-[#EAE6DF] hover:border-[#D4AF37] hover:text-[#D4AF37]"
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
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-white/10 bg-[#0B0E14] lg:hidden"
            >
              <div className="flex flex-col px-4 py-4 space-y-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="border-b border-white/5 py-3 text-xs uppercase tracking-[0.2em] text-slate-300 hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={LAWYER_PROFILE.phoneHref}
                  className="mt-3 flex items-center justify-center gap-2 bg-[#D4AF37] py-3 text-xs font-semibold uppercase tracking-widest text-[#0B0E14]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {LAWYER_PROFILE.phoneDisplay}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* FULL-SCREEN CINEMATIC HERO */}
        <section className="relative flex min-h-[86vh] items-end overflow-hidden border-b border-white/10">
          {/* Full-Bleed Architectural Boardroom Backdrop */}
          <div className="absolute inset-0">
            <Image
              src="/images/law-office-dark.jpg"
              alt="Demir Hukuk & Danışmanlık Levent akşam ofis toplantı salonu"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/75 to-[#0B0E14]/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E14]/90 via-[#0B0E14]/45 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 lg:px-8">
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
              {/* Left Asymmetric Editorial Headline */}
              <div className="space-y-6 lg:col-span-8">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4AF37]"
                >
                  <span className="h-px w-10 bg-[#D4AF37]" />
                  <span>
                    {LAWYER_PROFILE.barAssociation} • Sicil{" "}
                    {LAWYER_PROFILE.barRegistryNo}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.08 }}
                  className="font-editorial-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#F6F3EC] sm:text-6xl lg:text-[68px]"
                >
                  Yüksek Özen Gerektiren Dosyalarda Stratejik Hukuki Temsil.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.16 }}
                  className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-8"
                >
                  Levent merkezli {LAWYER_PROFILE.firmName}; şirketler,
                  yöneticiler ve bireysel müvekkiller için ticaret, ceza,
                  gayrimenkul, iş, aile ve miras hukuku uyuşmazlıklarında
                  disiplinli, gizlilik odaklı ve öngörülebilir hukuki süreç
                  yönetimi sunar.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.24 }}
                  className="flex flex-col gap-3.5 pt-2 sm:flex-row"
                >
                  <a
                    href="#iletisim"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#D4AF37] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0E14] hover:bg-[#E2C258] transition-colors"
                  >
                    Ön Görüşme Talep Et
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 border border-white/25 bg-[#0B0E14]/60 px-7 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#EAE6DF] backdrop-blur-sm hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {LAWYER_PROFILE.phoneDisplay}
                  </a>
                </motion.div>
              </div>

              {/* Right Vertical Executive Index Card */}
              <motion.aside
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.28 }}
                className="lg:col-span-4 border border-white/15 bg-[#141923]/88 p-6 backdrop-blur-md space-y-5"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                  Kurumsal Kimlik Özeti
                </p>
                <div className="divide-y divide-white/10 text-xs">
                  <div className="flex items-center justify-between py-3">
                    <span className="text-slate-400">Kurucu Avukat</span>
                    <span className="font-medium text-[#F4F1EA]">
                      {LAWYER_PROFILE.fullName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-slate-400">Mezuniyet</span>
                    <span className="font-medium text-[#F4F1EA]">
                      İstanbul Ünv. Hukuk
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-slate-400">Deneyim</span>
                    <span className="font-medium text-[#F4F1EA]">
                      {LAWYER_PROFILE.experienceYears}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-slate-400">Merkez</span>
                    <span className="font-medium text-[#F4F1EA]">
                      Levent, Beşiktaş
                    </span>
                  </div>
                </div>
                <a
                  href="#calisma-alanlari"
                  className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4AF37] hover:underline underline-offset-4"
                >
                  Faaliyet Alanlarına Geç
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* TRUST BAR — Dark Architectural Ledger */}
        <section className="border-b border-white/10 bg-[#0F131C]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {TRUST_CREDENTIALS.map((cred, i) => (
              <div
                key={cred.label}
                className="px-6 py-7 sm:border-b sm:border-white/10 lg:border-b-0"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                  0{i + 1} / {cred.label}
                </p>
                <p className="mt-2 font-editorial-serif text-2xl font-medium text-[#F4F1EA]">
                  {cred.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{cred.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRACTICE AREAS — Asymmetric Sticky Left + High-Contrast Stacked Slate Panels */}
        <section id="calisma-alanlari" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Sticky Left Editorial Column */}
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28 space-y-6">
                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                      Faaliyet Alanları
                    </p>
                    <h2 className="font-editorial-serif text-4xl font-medium leading-tight text-[#F6F3EC] sm:text-5xl">
                      Uzmanlık ve Temsil Kapsamı
                    </h2>
                    <div className="h-px w-14 bg-[#D4AF37]" />
                  </div>
                  <p className="text-sm leading-7 text-slate-400">
                    Ticari uyuşmazlıklardan ağır ceza savunmasına, gayrimenkul
                    ve miras davalarından aile hukukuna kadar her dosya bağımsız
                    risk analizi ve mevzuat araştırmasıyla ele alınır.
                  </p>
                  <nav
                    aria-label="Çalışma alanları hızlı erişim"
                    className="hidden lg:flex flex-col divide-y divide-white/10 border-y border-white/10"
                  >
                    {PRACTICE_AREAS.map((area) => (
                      <a
                        key={area.id}
                        href={`#alan-${area.id}`}
                        className="flex items-center justify-between py-3 text-xs tracking-wider text-slate-300 hover:text-[#D4AF37] transition-colors"
                      >
                        <span>
                          <span className="mr-2 font-mono text-[#D4AF37]/80">
                            {area.number}
                          </span>
                          {area.shortTitle}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    ))}
                  </nav>
                </div>
              </div>

              {/* Right Stacked Authoritative Slate Panels */}
              <div className="space-y-5 lg:col-span-8">
                {PRACTICE_AREAS.map((area) => (
                  <motion.div
                    id={`alan-${area.id}`}
                    key={area.id}
                    variants={slowReveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="group border border-white/10 bg-[#141923] p-6 sm:p-8 transition-colors duration-300 hover:border-[#D4AF37]/45"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                      <div className="flex items-center gap-4">
                        <span className="font-editorial-serif text-3xl font-medium text-[#D4AF37]/90">
                          {area.number}
                        </span>
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                            {area.statute}
                          </p>
                          <h3 className="mt-1 font-editorial-serif text-2xl font-medium text-[#F6F3EC] sm:text-3xl">
                            {area.title}
                          </h3>
                        </div>
                      </div>
                      <span className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#0B0E14] text-[#D4AF37]">
                        <PracticeIcon name={area.icon} className="h-5 w-5" />
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-slate-300">
                      {area.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {area.highlights.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 border border-white/5 bg-[#0B0E14]/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D4AF37]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION — Asymmetric Editorial Profile & Dramatic Portrait */}
        <section
          id="hakkimda"
          className="border-y border-white/10 bg-[#0F131C] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Editorial Narrative (7 cols) */}
              <motion.div
                variants={slowReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="space-y-6 lg:col-span-7 order-2 lg:order-1"
              >
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                    Kurucu Avukat
                  </p>
                  <h2 className="font-editorial-serif text-4xl font-medium text-[#F6F3EC] sm:text-5xl">
                    {LAWYER_PROFILE.fullName}
                  </h2>
                  <div className="h-px w-14 bg-[#D4AF37]" />
                </div>

                <blockquote className="border-l-2 border-[#D4AF37] pl-5 font-editorial-serif text-xl italic leading-relaxed text-[#F4F1EA] sm:text-2xl">
                  &ldquo;{LAWYER_PROFILE.philosophyQuote}&rdquo;
                </blockquote>

                <div className="space-y-4 text-sm leading-7 text-slate-300 sm:text-[15px]">
                  {LAWYER_PROFILE.bioParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-3">
                  {LAWYER_PROFILE.education.map((edu, idx) => (
                    <div
                      key={idx}
                      className="border border-white/10 bg-[#141923] p-4 space-y-1.5"
                    >
                      <p className="text-[11px] font-mono text-[#D4AF37]">
                        {edu.period}
                      </p>
                      <p className="text-xs font-semibold leading-snug text-[#F4F1EA]">
                        {edu.institution}
                      </p>
                      <p className="text-[11px] text-slate-400">{edu.degree}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right Dramatic Framed Portrait (5 cols) */}
              <motion.div
                variants={slowReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="lg:col-span-5 order-1 lg:order-2"
              >
                <div className="relative mx-auto max-w-md">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -left-4 -top-4 inset-0 border border-[#D4AF37]/35"
                  />
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/15 bg-[#141923]">
                    <Image
                      src="/images/lawyer-portrait.jpg"
                      alt="Av. Kerem Demir — Demir Hukuk & Danışmanlık Kurucusu"
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-6">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]">
                        {LAWYER_PROFILE.barAssociation} • Sicil{" "}
                        {LAWYER_PROFILE.barRegistryNo}
                      </p>
                      <p className="mt-1 font-editorial-serif text-2xl text-[#F6F3EC]">
                        {LAWYER_PROFILE.fullName}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* LEGAL PROCESS — Vertical Asymmetric Editorial Rail */}
        <section id="surec" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Çalışma Metodolojisi
              </p>
              <h2 className="font-editorial-serif text-4xl font-medium text-[#F6F3EC] sm:text-5xl">
                Hukuki Süreç Nasıl İşler?
              </h2>
              <p className="text-sm leading-7 text-slate-400">
                Her dosya dört temel aşamada, yazılı raporlama ve süre kontrolü
                disipliniyle yürütülür.
              </p>
            </div>

            <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
              {LEGAL_PROCESS_STEPS.map((step) => (
                <motion.div
                  key={step.number}
                  variants={slowReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center"
                >
                  <div className="flex items-baseline gap-4 md:col-span-3">
                    <span className="font-editorial-serif text-4xl font-medium text-[#D4AF37] sm:text-5xl">
                      {step.number}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                      {step.duration}
                    </span>
                  </div>
                  <div className="md:col-span-6 space-y-2">
                    <h3 className="font-editorial-serif text-2xl font-medium text-[#F6F3EC]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-7 text-slate-300">
                      {step.description}
                    </p>
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    <span className="inline-block border border-[#D4AF37]/30 bg-[#141923] px-3.5 py-2 text-xs text-[#D4AF37]">
                      {step.deliverable}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO LEGAL ARTICLES — Editorial Monograph List */}
        <section
          id="makaleler"
          className="border-y border-white/10 bg-[#0F131C] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                  Hukuki Yayınlar &amp; Rehberler
                </p>
                <h2 className="font-editorial-serif text-4xl font-medium text-[#F6F3EC] sm:text-5xl">
                  Hukuki Makaleler &amp; Güncel İncelemeler
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Okumak için başlığa tıklayın
              </p>
            </div>

            <div className="mt-12 space-y-4">
              {LEGAL_ARTICLES.map((article, idx) => (
                <motion.article
                  key={article.id}
                  variants={slowReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  onClick={() => onOpenArticle(article)}
                  className="group cursor-pointer grid grid-cols-1 gap-5 border border-white/10 bg-[#141923] p-6 sm:p-8 transition-colors duration-300 hover:border-[#D4AF37]/60 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-3 space-y-2 text-xs">
                    <span className="font-mono text-[#D4AF37]">
                      0{idx + 1} • {article.category}
                    </span>
                    <div className="flex flex-wrap items-center gap-3 text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 text-[#D4AF37]/80" />
                        {article.statuteRef}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-2">
                    <h3 className="font-editorial-serif text-2xl font-medium leading-snug text-[#F6F3EC] group-hover:text-[#D4AF37] transition-colors sm:text-3xl">
                      {article.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between lg:col-span-2 lg:flex-col lg:items-end lg:gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                      İncele
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION — Dark Architectural Hairlines */}
        <section id="sss" className="py-20 sm:py-28">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Bilgilendirme
              </p>
              <h2 className="font-editorial-serif text-4xl font-medium text-[#F6F3EC] sm:text-5xl">
                Sıkça Sorulan Sorular
              </h2>
            </div>

            <div className="mt-12 space-y-3">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`border transition-colors ${
                      isOpen
                        ? "border-[#D4AF37]/50 bg-[#141923]"
                        : "border-white/10 bg-[#10141D]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#D4AF37]">
                          0{idx + 1}
                        </span>
                        <span className="font-editorial-serif text-xl font-medium text-[#F6F3EC] sm:text-2xl">
                          {faq.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#D4AF37] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 pl-12 text-sm leading-7 text-slate-300">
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
        </section>

        {/* CONTACT & MAP — Reversed Asymmetric Executive Briefing Layout */}
        <section
          id="iletisim"
          className="border-t border-white/10 bg-[#0F131C] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Gizli Ön Değerlendirme &amp; İletişim
              </p>
              <h2 className="font-editorial-serif text-4xl font-medium text-[#F6F3EC] sm:text-5xl">
                Ön Görüşme Planlayın
              </h2>
              <p className="text-sm leading-7 text-slate-400">
                Kurumsal veya bireysel dosyanızın ilk değerlendirmesi için
                aşağıdaki form üzerinden randevu talep edebilir veya doğrudan
                Levent ofis hattımıza ulaşabilirsiniz.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Dark Slate Form (7 cols) */}
              <div className="lg:col-span-7">
                <ConsultationForm
                  theme="dark"
                  preselectedTopic={preselectedTopic}
                />
              </div>

              {/* Right: Direct Contact & Dark Map Preview (5 cols) */}
              <div className="space-y-5 lg:col-span-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="flex items-center justify-between border border-white/10 bg-[#141923] p-5 hover:border-[#D4AF37]/60 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Phone className="h-4 w-4 text-[#D4AF37]" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                          Doğrudan Ofis Hattı
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#F6F3EC]">
                          {LAWYER_PROFILE.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" />
                  </a>

                  <a
                    href={LAWYER_PROFILE.emailHref}
                    className="flex items-center justify-between border border-white/10 bg-[#141923] p-5 hover:border-[#D4AF37]/60 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Mail className="h-4 w-4 text-[#D4AF37]" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                          Elektronik Posta
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#F6F3EC]">
                          {LAWYER_PROFILE.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" />
                  </a>
                </div>

                <LeventMapPreview theme="dark" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* OBSIDIAN FOOTER */}
      <footer className="border-t border-white/10 bg-[#07090D] pt-12 pb-32 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3.5">
              <span className="font-editorial-serif text-2xl font-semibold text-[#D4AF37]">
                {LAWYER_PROFILE.monogram}
              </span>
              <span className="h-6 w-px bg-white/15" />
              <div>
                <p className="font-editorial-serif text-lg text-[#F6F3EC]">
                  {LAWYER_PROFILE.firmName}
                </p>
                <p className="text-xs text-slate-400">
                  {LAWYER_PROFILE.fullName} • {LAWYER_PROFILE.barAssociation}{" "}
                  Sicil: {LAWYER_PROFILE.barRegistryNo}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.18em]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-slate-500">
            <p>{LAWYER_PROFILE.tbbDisclaimer}</p>
            <p className="flex flex-wrap items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]/80" />
              <span>
                © 2026 {LAWYER_PROFILE.firmName} • {LAWYER_PROFILE.fullAddress}
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
