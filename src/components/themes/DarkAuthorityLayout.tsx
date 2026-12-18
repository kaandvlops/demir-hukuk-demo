"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Clock,
  MapPin,
} from "lucide-react";
import {
  LAWYER_PROFILE,
  CASE_EXPERIENCES,
  PRACTICE_AREAS,
  LEGAL_PROCESS_STEPS,
  LEGAL_ARTICLES,
  FAQ_ITEMS,
  type LegalArticle,
} from "@/data/legalContent";
import { ConsultationForm } from "@/components/shared/ConsultationForm";
import { LeventMapPreview } from "@/components/shared/LeventMapPreview";

interface DarkAuthorityLayoutProps {
  onOpenArticle: (article: LegalArticle) => void;
  onRequestConsultation: (topic?: string) => void;
  preselectedTopic?: string;
}

const NAV_LINKS = [
  { href: "#egitim", label: "Eğitim & Özgeçmiş" },
  { href: "#davalar", label: "Yürütülen Davalar" },
  { href: "#calisma-alanlari", label: "Alanlar" },
  { href: "#makaleler", label: "Yayınlar" },
  { href: "#sss", label: "SSS" },
  { href: "#iletisim", label: "İletişim" },
];

export function DarkAuthorityLayout({
  onOpenArticle,
  onRequestConsultation,
  preselectedTopic,
}: DarkAuthorityLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-100 font-clean-sans">
      {/* Matte Black Minimal Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-[#0A0A0B]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <span className="font-editorial-serif text-xl font-semibold tracking-widest text-white shrink-0">
              {LAWYER_PROFILE.monogram}
            </span>
            <span className="h-5 w-px bg-zinc-800 shrink-0" />
            <div className="min-w-0">
              <p className="font-editorial-serif text-base font-medium tracking-wide text-white sm:text-xl leading-none truncate">
                {LAWYER_PROFILE.fullName}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-zinc-500 truncate">
                {LAWYER_PROFILE.firmName}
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
                className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={LAWYER_PROFILE.phoneHref}
              className="text-xs font-medium text-zinc-300 hover:text-white transition-colors"
            >
              {LAWYER_PROFILE.phoneDisplay}
            </a>
            <a
              href="#iletisim"
              className="bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
            >
              Ön Görüşme
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden border border-zinc-800 p-2 text-zinc-200"
            aria-label="Menüyü aç veya kapat"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="border-t border-zinc-800 bg-[#0A0A0B] px-4 py-4 lg:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-zinc-900 py-3 text-sm text-zinc-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={LAWYER_PROFILE.phoneHref}
                className="mt-3 flex items-center justify-center gap-2 bg-white py-3 text-sm font-semibold text-zinc-950"
              >
                <Phone className="h-4 w-4" />
                {LAWYER_PROFILE.phoneDisplay}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO — Quiet Monochrome Dark Authority */}
        <section className="border-b border-zinc-800 py-14 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-zinc-400">
                  {LAWYER_PROFILE.barAssociation} • Sicil No:{" "}
                  {LAWYER_PROFILE.barRegistryNo} • Levent, İstanbul
                </p>

                <h1 className="font-editorial-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl">
                  {LAWYER_PROFILE.heroHeadline}
                </h1>

                <p className="max-w-xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
                  {LAWYER_PROFILE.heroSummary}
                </p>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <a
                    href="#iletisim"
                    className="inline-flex items-center justify-center gap-2 bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 hover:bg-zinc-200 transition-colors"
                  >
                    Ön Görüşme Talep Et
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="inline-flex items-center justify-center gap-2 border border-zinc-700 px-6 py-3.5 text-xs font-medium tracking-wider text-zinc-200 hover:border-white hover:text-white transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {LAWYER_PROFILE.phoneDisplay}
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-6 border-t border-zinc-800 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Lisans
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-100">
                      İstanbul Ünv. Hukuk
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Yüksek Lisans
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-100">
                      Galatasaray Ünv. (LL.M.)
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Tecrübe
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-100">
                      {LAWYER_PROFILE.experienceYears} • Aktif Temsil
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="mx-auto max-w-sm lg:max-w-none border border-zinc-800 bg-[#141416]">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src="/images/lawyer-portrait.jpg"
                      alt="Av. Kerem Demir — Kurucu Avukat"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-3 text-xs text-zinc-400">
                    <span className="font-medium text-white">
                      {LAWYER_PROFILE.fullName}
                    </span>
                    <span>İstanbul Barosu • 54218</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: EDUCATION & ACADEMIC BACKGROUND */}
        <section
          id="egitim"
          className="border-b border-zinc-800 bg-[#111113] py-16 sm:py-22"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                  Akademik Geçmiş
                </p>
                <h2 className="font-editorial-serif text-3xl font-medium text-white sm:text-4xl">
                  Eğitim ve Mesleki Yetkinlikler
                </h2>
                <div className="space-y-3 text-sm leading-7 text-zinc-400">
                  {LAWYER_PROFILE.bioParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-8 lg:col-span-8">
                <div className="divide-y divide-zinc-800 border border-zinc-800 bg-[#0A0A0B]">
                  {LAWYER_PROFILE.education.map((edu, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 gap-2 p-6 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="font-mono text-xs text-zinc-500 sm:col-span-3">
                        {edu.period}
                      </div>
                      <div className="space-y-1 sm:col-span-9">
                        <p className="font-editorial-serif text-2xl font-medium text-white">
                          {edu.institution} — {edu.department}
                        </p>
                        <p className="text-xs uppercase tracking-wider text-zinc-400">
                          {edu.degree}
                        </p>
                        <p className="pt-1 text-sm leading-relaxed text-zinc-400">
                          {edu.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                    Sertifikalar &amp; Uzmanlık Programları
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {LAWYER_PROFILE.certifications.map((cert, i) => (
                      <div
                        key={i}
                        className="border border-zinc-800 bg-[#0A0A0B] p-4 space-y-1"
                      >
                        <p className="text-sm font-medium text-zinc-100">
                          {cert.title}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {cert.issuer} • {cert.year}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: HANDLED CASE EXPERIENCES */}
        <section id="davalar" className="border-b border-zinc-800 py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-8 md:flex-row md:items-end">
              <div className="space-y-2">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                  Dava ve Temsil Deneyimi
                </p>
                <h2 className="font-editorial-serif text-3xl font-medium text-white sm:text-5xl">
                  Öne Çıkan Yürütülen Davalar
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-zinc-500">
                Müvekkil gizliliği ve TBB kuralları çerçevesinde taraf bilgileri
                olmaksızın, büromuzda aktif takip edilen temel dava türleri.
              </p>
            </div>

            <div className="divide-y divide-zinc-800">
              {CASE_EXPERIENCES.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:items-start"
                >
                  <div className="space-y-1 lg:col-span-3">
                    <span className="font-mono text-xs text-zinc-500">
                      {item.number}
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                      {item.category}
                    </p>
                    <p className="text-xs text-zinc-500">{item.court}</p>
                  </div>
                  <div className="space-y-2 lg:col-span-6">
                    <h3 className="font-editorial-serif text-2xl font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {item.scope}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 lg:col-span-3 lg:flex-col lg:items-end">
                    <span className="border border-zinc-800 bg-[#141416] px-2.5 py-1 text-[11px] text-zinc-400">
                      {item.statute}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRequestConsultation(item.practiceTitle)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-white underline underline-offset-4 hover:text-zinc-300 transition-colors"
                    >
                      Görüşme Talep Et
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: PRACTICE AREAS */}
        <section
          id="calisma-alanlari"
          className="border-b border-zinc-800 bg-[#111113] py-16 sm:py-22"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                Uzmanlıklar
              </p>
              <h2 className="font-editorial-serif text-3xl font-medium text-white sm:text-4xl">
                Çalışma Alanları
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px border border-zinc-800 bg-zinc-800 md:grid-cols-2 lg:grid-cols-3">
              {PRACTICE_AREAS.map((area) => (
                <div
                  key={area.id}
                  className="bg-[#0A0A0B] p-6 sm:p-7 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-mono">{area.number}</span>
                    <span>{area.statute}</span>
                  </div>
                  <h3 className="font-editorial-serif text-2xl font-medium text-white">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {area.summary}
                  </p>
                  <ul className="space-y-1.5 border-t border-zinc-900 pt-4 text-xs text-zinc-400">
                    {area.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-zinc-300" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: PROCESS */}
        <section className="border-b border-zinc-800 py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
              Metodoloji
            </p>
            <h2 className="mt-2 font-editorial-serif text-3xl font-medium text-white sm:text-4xl">
              Hukuki Süreç Nasıl İşler?
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LEGAL_PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="border-t border-zinc-700 pt-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-mono text-white">{step.number}</span>
                    <span>{step.duration}</span>
                  </div>
                  <h3 className="font-editorial-serif text-xl font-medium text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: LEGAL ARTICLES */}
        <section
          id="makaleler"
          className="border-b border-zinc-800 bg-[#111113] py-16 sm:py-22"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                  Hukuki Yayınlar
                </p>
                <h2 className="mt-2 font-editorial-serif text-3xl font-medium text-white sm:text-4xl">
                  Makaleler &amp; Güncel Rehberler
                </h2>
              </div>
              <p className="text-xs text-zinc-500">
                Okumak için başlığa tıklayınız.
              </p>
            </div>

            <div className="mt-10 divide-y divide-zinc-800 border-y border-zinc-800">
              {LEGAL_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  onClick={() => onOpenArticle(article)}
                  className="cursor-pointer grid grid-cols-1 gap-3 py-6 hover:bg-white/[0.02] transition-colors lg:grid-cols-12 lg:items-center"
                >
                  <div className="text-xs text-zinc-500 lg:col-span-3 space-y-1">
                    <p className="font-medium text-zinc-300">
                      {article.category}
                    </p>
                    <p>{article.statuteRef}</p>
                  </div>
                  <div className="lg:col-span-7 space-y-1.5">
                    <h3 className="font-editorial-serif text-2xl font-medium text-white">
                      {article.title}
                    </h3>
                    <p className="text-sm text-zinc-400">{article.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 lg:col-span-2 lg:flex-col lg:items-end lg:gap-2">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                    <span className="font-medium text-white">İncele →</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ */}
        <section id="sss" className="border-b border-zinc-800 py-16 sm:py-22">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
              Bilgilendirme
            </p>
            <h2 className="mt-2 font-editorial-serif text-3xl font-medium text-white sm:text-4xl">
              Sıkça Sorulan Sorular
            </h2>

            <div className="mt-8 divide-y divide-zinc-800 border-y border-zinc-800">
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
                      <span className="font-editorial-serif text-xl font-medium text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pt-3 text-sm leading-7 text-zinc-400">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 7: CONTACT */}
        <section id="iletisim" className="bg-[#111113] py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-6 space-y-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                    Ön Değerlendirme &amp; İletişim
                  </p>
                  <h2 className="font-editorial-serif text-3xl font-medium text-white sm:text-4xl">
                    Ön Görüşme Planlayın
                  </h2>
                </div>
                <ConsultationForm
                  theme="dark"
                  preselectedTopic={preselectedTopic}
                />
              </div>

              <div className="space-y-4 lg:col-span-5 lg:pt-20">
                <a
                  href={LAWYER_PROFILE.phoneHref}
                  className="flex items-center justify-between border border-zinc-800 bg-[#141416] p-4 hover:border-zinc-500 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-white" />
                    <div>
                      <p className="text-[11px] text-zinc-500">Telefon</p>
                      <p className="text-sm font-semibold text-white">
                        {LAWYER_PROFILE.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>

                <a
                  href={LAWYER_PROFILE.emailHref}
                  className="flex items-center justify-between border border-zinc-800 bg-[#141416] p-4 hover:border-zinc-500 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-white" />
                    <div>
                      <p className="text-[11px] text-zinc-500">E-posta</p>
                      <p className="text-sm font-semibold text-white">
                        {LAWYER_PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>

                <LeventMapPreview theme="dark" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800 bg-[#070708] pt-10 pb-24 text-zinc-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-4 text-xs leading-relaxed">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-900 pb-5">
            <p className="font-medium text-white">
              {LAWYER_PROFILE.fullName} | {LAWYER_PROFILE.firmName}
            </p>
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {LAWYER_PROFILE.fullAddress}
            </p>
          </div>
          <p>{LAWYER_PROFILE.tbbDisclaimer}</p>
          <p className="text-zinc-600">
            © 2026 {LAWYER_PROFILE.firmName} • {LAWYER_PROFILE.barAssociation}{" "}
            Sicil No: {LAWYER_PROFILE.barRegistryNo}
          </p>
        </div>
      </footer>
    </div>
  );
}
