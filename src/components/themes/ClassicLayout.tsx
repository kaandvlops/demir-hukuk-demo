"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  BookOpen,
  Clock,
  Scale,
  Award,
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

interface ClassicLayoutProps {
  onOpenArticle: (article: LegalArticle) => void;
  preselectedTopic?: string;
}

const NAV_LINKS = [
  { href: "#calisma-alanlari", label: "Çalışma Alanları" },
  { href: "#hakkimda", label: "Hakkımda" },
  { href: "#surec", label: "Hukuki Süreç" },
  { href: "#makaleler", label: "Makaleler" },
  { href: "#sss", label: "SSS" },
  { href: "#iletisim", label: "İletişim" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ClassicLayout({
  onOpenArticle,
  preselectedTopic,
}: ClassicLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#0F172A] font-clean-sans">
      {/* Top Institutional Utility Bar */}
      <div className="border-b border-[#C5A059]/25 bg-[#090F1E] text-[#E2E8F0]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-[#C5A059]">
              <Scale className="h-3.5 w-3.5" />
              {LAWYER_PROFILE.barAssociation} • Sicil No:{" "}
              {LAWYER_PROFILE.barRegistryNo}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
              {LAWYER_PROFILE.district}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={LAWYER_PROFILE.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-[#C5A059] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#C5A059]" />
              {LAWYER_PROFILE.email}
            </a>
            <a
              href={LAWYER_PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#F8F6F0] hover:text-[#C5A059] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#C5A059]" />
              {LAWYER_PROFILE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Classical Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#C5A059]/25 bg-[#0F172A]/95 text-[#F8F6F0] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="flex h-11 w-11 items-center justify-center border border-[#C5A059]/70 bg-[#0F172A] font-classic-serif text-lg font-semibold tracking-wider text-[#C5A059] transition-colors group-hover:bg-[#C5A059] group-hover:text-[#0F172A]">
              {LAWYER_PROFILE.monogram}
            </div>
            <div>
              <p className="font-classic-serif text-lg font-semibold leading-tight tracking-wide text-[#F8F6F0] sm:text-xl">
                {LAWYER_PROFILE.firmName}
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
                {LAWYER_PROFILE.fullName}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Ana Menü"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.14em] text-slate-200 hover:text-[#C5A059] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#iletisim"
              className="border border-[#C5A059] bg-[#C5A059]/10 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#0F172A] transition-colors"
            >
              Ön Görüşme
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden border border-[#C5A059]/40 p-2 text-[#F8F6F0] hover:text-[#C5A059]"
            aria-label="Menüyü aç veya kapat"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[#C5A059]/20 bg-[#0F172A] lg:hidden"
            >
              <div className="flex flex-col space-y-1 px-4 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="border-b border-white/5 py-3 text-sm tracking-wide text-slate-200 hover:text-[#C5A059]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={LAWYER_PROFILE.phoneHref}
                  className="mt-3 flex items-center justify-center gap-2 border border-[#C5A059] bg-[#C5A059] py-3 text-sm font-medium text-[#0F172A]"
                >
                  <Phone className="h-4 w-4" />
                  {LAWYER_PROFILE.phoneDisplay}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* HERO SECTION — Symmetrical, dignified classical layout */}
        <section className="relative overflow-hidden bg-[#0F172A] text-[#F8F6F0]">
          {/* Delicate classical vertical architectural borders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent"
          />

          <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.26em] text-[#C5A059]"
              >
                <span className="h-px w-8 bg-[#C5A059]/70" />
                <span>Levent, İstanbul • Kuruluş 2013</span>
                <span className="h-px w-8 bg-[#C5A059]/70" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08 }}
                className="font-classic-serif text-3xl font-medium leading-[1.18] tracking-tight text-[#F8F6F0] sm:text-5xl lg:text-[54px]"
              >
                Hukuki Süreçlerinizde Şeffaf, Titiz ve İlkeli Temsil
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16 }}
                className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-8"
              >
                {LAWYER_PROFILE.fullName} tarafından yürütülen{" "}
                {LAWYER_PROFILE.firmName}, bireysel ve kurumsal müvekkillerin
                dava, arabuluculuk ve önleyici hukuki danışmanlık süreçlerini
                mevzuata tam hâkimiyet ve düzenli bilgilendirme ilkesiyle takip
                eder.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.24 }}
                className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row"
              >
                <a
                  href="#iletisim"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#C5A059] bg-[#C5A059] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0F172A] hover:bg-[#D5B26E] transition-colors"
                >
                  Ön Görüşme Planla
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={LAWYER_PROFILE.phoneHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#C5A059]/45 bg-transparent px-7 py-3.5 text-sm font-medium tracking-wide text-[#F8F6F0] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C5A059]" />
                  {LAWYER_PROFILE.phoneDisplay}
                </a>
              </motion.div>
            </div>

            {/* Framed Classical Architectural Library Visual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.32 }}
              className="mx-auto mt-12 max-w-5xl sm:mt-16"
            >
              <div className="relative border border-[#C5A059]/40 p-2 sm:p-3 bg-[#141E33]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src="/images/law-office-classic.jpg"
                    alt="Demir Hukuk & Danışmanlık Levent ofis kütüphanesi ve toplantı odası"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 flex flex-wrap items-end justify-between gap-4 p-4 sm:p-7">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]">
                        Merkez Ofis • Levent / Beşiktaş
                      </p>
                      <p className="font-classic-serif text-lg text-[#F8F6F0] sm:text-2xl">
                        Geleneksel Hukuk Disiplini, Güncel Mevzuat Takibi
                      </p>
                    </div>
                    <a
                      href="#calisma-alanlari"
                      className="hidden sm:inline-flex items-center gap-2 border-b border-[#C5A059] pb-1 text-xs uppercase tracking-[0.18em] text-[#F8F6F0] hover:text-[#C5A059]"
                    >
                      Çalışma Alanlarını İncele
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* TRUST CREDENTIALS LEDGER STRIP */}
        <section
          aria-label="Mesleki Bilgiler ve Baro Kaydı"
          className="border-y border-[#C5A059]/35 bg-[#EFECE3]"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#C5A059]/25 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {TRUST_CREDENTIALS.map((cred) => (
              <div
                key={cred.label}
                className="px-6 py-6 text-center sm:border-b sm:border-[#C5A059]/20 lg:border-b-0"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E6F32]">
                  {cred.label}
                </p>
                <p className="mt-1.5 font-classic-serif text-xl font-semibold text-[#0F172A]">
                  {cred.value}
                </p>
                <p className="mt-1 text-xs text-slate-600">{cred.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRACTICE AREAS — Symmetrical 3x2 Classical Grid with Roman Numerals */}
        <section
          id="calisma-alanlari"
          className="py-16 sm:py-24 bg-[#F8F6F0]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mx-auto max-w-2xl text-center space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8E6F32]">
                Faaliyet Alanları
              </p>
              <h2 className="font-classic-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
                Başlıca Çalışma Alanlarımız
              </h2>
              <div className="mx-auto h-px w-16 bg-[#C5A059]" />
              <p className="pt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Özel hukuk ve ceza hukuku uyuşmazlıklarında mevzuat ve güncel
                Yargıtay içtihatları çerçevesinde temsil ve bilgilendirme
                sunulan temel hukuk dalları.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PRACTICE_AREAS.map((area, index) => (
                <motion.div
                  key={area.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: index * 0.05 }}
                  className="group flex flex-col justify-between border border-[#D9D1BE] bg-white p-7 transition-all duration-300 hover:border-[#C5A059] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#EFECE3] pb-4">
                      <span className="font-classic-serif text-2xl font-medium text-[#C5A059]">
                        {area.roman}.
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center border border-[#C5A059]/35 bg-[#F8F6F0] text-[#0F172A] transition-colors group-hover:bg-[#0F172A] group-hover:text-[#C5A059]">
                        <PracticeIcon name={area.icon} className="h-5 w-5" />
                      </div>
                    </div>

                    <p className="mt-4 text-[11px] font-medium uppercase tracking-wider text-[#8E6F32]">
                      {area.statute}
                    </p>
                    <h3 className="mt-1.5 font-classic-serif text-xl font-semibold text-[#0F172A]">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {area.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#EFECE3] pt-4 text-xs leading-relaxed text-slate-700">
                      {area.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C5A059]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3">
                    <a
                      href="#iletisim"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F172A] group-hover:text-[#8E6F32] transition-colors"
                    >
                      Süreç Hakkında Bilgi Al
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION — Symmetrical 50/50 Framed Portrait & Academic Ledger */}
        <section
          id="hakkimda"
          className="border-y border-[#D9D1BE] bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Portrait Column */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="lg:col-span-5"
              >
                <div className="relative mx-auto max-w-md">
                  {/* Decorative Brass Offset Frame */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -bottom-4 -right-4 inset-0 border border-[#C5A059]/60"
                  />
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#0F172A]/15 bg-[#0F172A]">
                    <Image
                      src="/images/lawyer-portrait.jpg"
                      alt="Av. Kerem Demir — Kurucu Avukat, İstanbul Barosu"
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="relative mt-4 border-l-2 border-[#C5A059] bg-[#F8F6F0] px-4 py-3">
                    <p className="font-classic-serif text-base font-semibold text-[#0F172A]">
                      {LAWYER_PROFILE.fullName}
                    </p>
                    <p className="text-xs text-slate-600">
                      Kurucu Avukat • {LAWYER_PROFILE.barAssociation} (Sicil:{" "}
                      {LAWYER_PROFILE.barRegistryNo})
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Biography & Education Column */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="space-y-6 lg:col-span-7"
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8E6F32]">
                    Kurucu Profili &amp; Mesleki Yaklaşım
                  </p>
                  <h2 className="font-classic-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
                    {LAWYER_PROFILE.fullName}
                  </h2>
                  <div className="h-px w-16 bg-[#C5A059]" />
                </div>

                <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-[15px]">
                  {LAWYER_PROFILE.bioParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <blockquote className="border-l-2 border-[#C5A059] bg-[#F8F6F0] px-5 py-4 font-classic-serif text-base italic leading-relaxed text-[#0F172A] sm:text-lg">
                  &ldquo;{LAWYER_PROFILE.philosophyQuote}&rdquo;
                </blockquote>

                {/* Education & Bar Ledger */}
                <div className="pt-2">
                  <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F172A]">
                    <Award className="h-4 w-4 text-[#C5A059]" />
                    Eğitim ve Mesleki Kayıtlar
                  </h3>
                  <div className="mt-4 divide-y divide-[#EFECE3] border-y border-[#EFECE3]">
                    {LAWYER_PROFILE.education.map((edu, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#0F172A]">
                            {edu.institution}
                          </p>
                          <p className="text-xs text-slate-600">{edu.degree}</p>
                        </div>
                        <span className="text-xs font-medium tracking-wider text-[#8E6F32]">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* LEGAL PROCESS — Horizontal 4-Step Classical Navy Timeline */}
        <section
          id="surec"
          className="bg-[#0F172A] py-16 text-[#F8F6F0] sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mx-auto max-w-2xl text-center space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059]">
                Şeffaf Çalışma Disiplini
              </p>
              <h2 className="font-classic-serif text-3xl font-semibold text-[#F8F6F0] sm:text-4xl">
                Hukuki Süreç Nasıl İşler?
              </h2>
              <div className="mx-auto h-px w-16 bg-[#C5A059]" />
              <p className="pt-2 text-sm leading-relaxed text-slate-300">
                İlk ön görüşmeden kararın kesinleşmesine kadar her aşamada açık
                bilgilendirme ve planlı takip esastır.
              </p>
            </motion.div>

            <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Connecting Gold Rule on Desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-10 right-10 top-10 h-px bg-[#C5A059]/35"
              />
              {LEGAL_PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.08 }}
                  className="relative flex flex-col justify-between border border-[#C5A059]/30 bg-[#141F36] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center border border-[#C5A059] bg-[#0F172A] font-classic-serif text-base font-semibold text-[#C5A059]">
                        {step.number}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="mt-5 font-classic-serif text-lg font-semibold leading-snug text-[#F8F6F0]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#C5A059]/20 pt-3 text-xs text-[#C5A059]">
                    Çıktı: {step.deliverable}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO LEGAL ARTICLES — 2x2 Editorial Journal Grid */}
        <section id="makaleler" className="bg-[#F8F6F0] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mx-auto max-w-2xl text-center space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8E6F32]">
                Bilgi Merkezi
              </p>
              <h2 className="font-classic-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
                Hukuki Makaleler &amp; Güncel Rehberler
              </h2>
              <div className="mx-auto h-px w-16 bg-[#C5A059]" />
              <p className="pt-2 text-sm leading-relaxed text-slate-600">
                Uygulamada sıkça karşılaşılan hukuki sorulara ilişkin mevzuat ve
                Yargıtay kararları ışığında hazırlanmış bilgilendirici rehberler.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {LEGAL_ARTICLES.map((article, idx) => (
                <motion.article
                  key={article.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.06 }}
                  onClick={() => onOpenArticle(article)}
                  className="group cursor-pointer flex flex-col justify-between border border-[#D9D1BE] bg-white p-7 transition-all duration-300 hover:border-[#C5A059] hover:shadow-md"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#8E6F32]">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <BookOpen className="h-3.5 w-3.5 text-[#C5A059]" />
                        {article.statuteRef}
                      </span>
                    </div>
                    <h3 className="mt-3 font-classic-serif text-xl font-semibold leading-snug text-[#0F172A] group-hover:text-[#8E6F32] transition-colors sm:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#EFECE3] pt-4 text-xs">
                    <span className="inline-flex items-center gap-3 text-slate-500">
                      <span>{article.date}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readTime}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#0F172A] group-hover:text-[#8E6F32]">
                      Makaleyi Oku
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section
          id="sss"
          className="border-t border-[#D9D1BE] bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8E6F32]">
                Aydınlatıcı Bilgiler
              </p>
              <h2 className="font-classic-serif text-3xl font-semibold text-[#0F172A] sm:text-4xl">
                Sıkça Sorulan Sorular
              </h2>
              <div className="mx-auto h-px w-16 bg-[#C5A059]" />
            </motion.div>

            <div className="mt-10 divide-y divide-[#E5DEC9] border-y border-[#E5DEC9]">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-classic-serif text-base font-semibold text-[#0F172A] sm:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#C5A059] transition-transform duration-300 ${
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
                          <p className="pt-3.5 text-sm leading-7 text-slate-600">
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

        {/* CONTACT & OFFICE LOCATION MAP */}
        <section
          id="iletisim"
          className="bg-[#0F172A] py-16 text-[#F8F6F0] sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left: Direct Contact + Levent Map */}
              <div className="space-y-6 lg:col-span-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A059]">
                    Randevu &amp; İletişim
                  </p>
                  <h2 className="font-classic-serif text-3xl font-semibold text-[#F8F6F0] sm:text-4xl">
                    Ön Görüşme İçin İletişime Geçin
                  </h2>
                  <div className="h-px w-16 bg-[#C5A059]" />
                  <p className="text-sm leading-relaxed text-slate-300">
                    Levent merkezli ofisimizde yüz yüze veya çevrim içi ön
                    görüşme randevusu oluşturmak için doğrudan telefonla
                    ulaşabilir ya da yan taraftaki formu doldurabilirsiniz.
                  </p>
                </div>

                {/* Quick Call & Email Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="flex items-center gap-4 border border-[#C5A059]/40 bg-[#152038] p-4 hover:border-[#C5A059] transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C5A059]/50 text-[#C5A059]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400">
                        Tek Tıkla Arama
                      </p>
                      <p className="font-medium text-[#F8F6F0]">
                        {LAWYER_PROFILE.phoneDisplay}
                      </p>
                    </div>
                  </a>
                  <a
                    href={LAWYER_PROFILE.emailHref}
                    className="flex items-center gap-4 border border-[#C5A059]/30 bg-[#152038] p-4 hover:border-[#C5A059] transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C5A059]/50 text-[#C5A059]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400">
                        Kurumsal E-posta
                      </p>
                      <p className="font-medium text-[#F8F6F0]">
                        {LAWYER_PROFILE.email}
                      </p>
                    </div>
                  </a>
                </div>

                <LeventMapPreview theme="classic" />
              </div>

              {/* Right: Consultation Form */}
              <div className="lg:col-span-7">
                <ConsultationForm
                  theme="classic"
                  preselectedTopic={preselectedTopic}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CLASSICAL FOOTER */}
      <footer className="border-t border-[#C5A059]/30 bg-[#090F1E] pt-12 pb-32 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center border border-[#C5A059]/70 font-classic-serif text-base font-semibold text-[#C5A059]">
                {LAWYER_PROFILE.monogram}
              </div>
              <div>
                <p className="font-classic-serif text-lg font-semibold text-[#F8F6F0]">
                  {LAWYER_PROFILE.firmName}
                </p>
                <p className="text-xs text-slate-400">
                  {LAWYER_PROFILE.fullName} • {LAWYER_PROFILE.barAssociation}{" "}
                  Sicil: {LAWYER_PROFILE.barRegistryNo}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-5 text-xs text-slate-400">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#C5A059] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-slate-400">
            <p>{LAWYER_PROFILE.tbbDisclaimer}</p>
            <p className="text-slate-500">
              © 2026 {LAWYER_PROFILE.firmName} — Tüm hakları saklıdır. •{" "}
              {LAWYER_PROFILE.fullAddress}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
