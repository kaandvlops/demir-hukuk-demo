"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  ArrowRight,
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

interface ClassicLayoutProps {
  onOpenArticle: (article: LegalArticle) => void;
  onRequestConsultation: (topic?: string) => void;
  preselectedTopic?: string;
}

const NAV_LINKS = [
  { href: "#egitim", label: "Eğitim & Özgeçmiş" },
  { href: "#davalar", label: "Yürütülen Davalar" },
  { href: "#calisma-alanlari", label: "Çalışma Alanları" },
  { href: "#makaleler", label: "Makaleler" },
  { href: "#sss", label: "SSS" },
  { href: "#iletisim", label: "İletişim" },
];

export function ClassicLayout({
  onOpenArticle,
  onRequestConsultation,
  preselectedTopic,
}: ClassicLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="min-h-screen bg-white text-zinc-950 font-clean-sans">
      {/* Minimal Top Bar */}
      <div className="border-b border-zinc-200 bg-zinc-50 text-zinc-600">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <span>
            {LAWYER_PROFILE.barAssociation} • Sicil No:{" "}
            {LAWYER_PROFILE.barRegistryNo} • {LAWYER_PROFILE.district}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={LAWYER_PROFILE.emailHref}
              className="hidden sm:inline hover:text-zinc-950 transition-colors"
            >
              {LAWYER_PROFILE.email}
            </a>
            <a
              href={LAWYER_PROFILE.phoneHref}
              className="font-semibold text-zinc-950 hover:underline"
            >
              {LAWYER_PROFILE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Crisp White Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-zinc-950 font-classic-serif text-sm font-semibold text-zinc-950">
              {LAWYER_PROFILE.monogram}
            </span>
            <div className="min-w-0">
              <p className="font-classic-serif text-base font-semibold leading-tight text-zinc-950 sm:text-lg truncate">
                {LAWYER_PROFILE.fullName}
              </p>
              <p className="text-[11px] text-zinc-500 truncate">
                {LAWYER_PROFILE.firmName}
              </p>
            </div>
          </a>

          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Ana Menü"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#iletisim"
              className="bg-zinc-950 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 transition-colors"
            >
              Ön Görüşme
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden border border-zinc-300 p-2 text-zinc-900"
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
          <nav className="border-t border-zinc-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-zinc-100 py-3 text-sm text-zinc-700 hover:text-zinc-950"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={LAWYER_PROFILE.phoneHref}
                className="mt-3 flex items-center justify-center gap-2 bg-zinc-950 py-3 text-sm font-medium text-white"
              >
                <Phone className="h-4 w-4" />
                {LAWYER_PROFILE.phoneDisplay}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO — Direct, High-Trust Executive Split with Attorney Portrait */}
        <section className="border-b border-zinc-200 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-6 lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  {LAWYER_PROFILE.fullName} • {LAWYER_PROFILE.barAssociation} (
                  {LAWYER_PROFILE.barRegistryNo})
                </p>

                <h1 className="font-classic-serif text-3xl font-semibold leading-[1.15] tracking-tight text-zinc-950 sm:text-5xl">
                  {LAWYER_PROFILE.heroHeadline}
                </h1>

                <p className="max-w-xl text-sm leading-7 text-zinc-600 sm:text-base sm:leading-8">
                  {LAWYER_PROFILE.heroSummary}
                </p>

                {/* Primary Client-Conversion Actions */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <a
                    href="#iletisim"
                    className="inline-flex items-center justify-center gap-2 bg-zinc-950 px-6 py-3.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
                  >
                    Ön Görüşme Planla
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="inline-flex items-center justify-center gap-2 border border-zinc-300 bg-white px-6 py-3.5 text-sm font-medium text-zinc-900 hover:border-zinc-950 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    {LAWYER_PROFILE.phoneDisplay}
                  </a>
                </div>

                {/* Immediate Academic & Bar Summary Strip */}
                <div className="grid grid-cols-2 gap-4 border-t border-zinc-200 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-zinc-500">Lisans</p>
                    <p className="mt-0.5 text-sm font-semibold text-zinc-950">
                      İstanbul Ünv. Hukuk
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Yüksek Lisans</p>
                    <p className="mt-0.5 text-sm font-semibold text-zinc-950">
                      Galatasaray Ünv. (LL.M.)
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-xs text-zinc-500">Mesleki Deneyim</p>
                    <p className="mt-0.5 text-sm font-semibold text-zinc-950">
                      {LAWYER_PROFILE.experienceYears} • Levent
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Executive Portrait */}
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-sm lg:max-w-none">
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-zinc-200 bg-zinc-100">
                    <Image
                      src="/images/lawyer-portrait.jpg"
                      alt="Av. Kerem Demir — İstanbul Barosu"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex items-center justify-between border-x border-b border-zinc-200 bg-zinc-50 px-4 py-3 text-xs text-zinc-600">
                    <span className="font-medium text-zinc-950">
                      {LAWYER_PROFILE.fullName}
                    </span>
                    <span>Levent, Beşiktaş</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: PROMINENT EDUCATION, DEGREES & CREDENTIALS */}
        <section id="egitim" className="border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Akademik Geçmiş &amp; Kimlik
                </p>
                <h2 className="font-classic-serif text-3xl font-semibold text-zinc-950">
                  Eğitim ve Mesleki Yetkinlikler
                </h2>
                <div className="space-y-3 pt-1 text-sm leading-7 text-zinc-600">
                  {LAWYER_PROFILE.bioParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-8 lg:col-span-8">
                {/* Degrees Ledger */}
                <div className="divide-y divide-zinc-200 border border-zinc-200 bg-white">
                  {LAWYER_PROFILE.education.map((edu, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 gap-2 p-6 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="text-xs font-semibold text-zinc-500 sm:col-span-3">
                        {edu.period}
                      </div>
                      <div className="space-y-1 sm:col-span-9">
                        <p className="font-classic-serif text-lg font-semibold text-zinc-950">
                          {edu.institution} — {edu.department}
                        </p>
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
                          {edu.degree}
                        </p>
                        <p className="pt-1 text-sm leading-relaxed text-zinc-600">
                          {edu.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Certifications Grid */}
                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    Sertifikalar &amp; Uzmanlık Eğitimleri
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {LAWYER_PROFILE.certifications.map((cert, i) => (
                      <div
                        key={i}
                        className="border border-zinc-200 bg-white p-4 space-y-1"
                      >
                        <p className="text-sm font-semibold text-zinc-950">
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

        {/* SECTION 2: PROMINENT HANDLED CASE EXPERIENCES */}
        <section id="davalar" className="border-b border-zinc-200 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Dava ve Temsil Tecrübesi
                </p>
                <h2 className="font-classic-serif text-3xl font-semibold text-zinc-950 sm:text-4xl">
                  Öne Çıkan Yürütülen Dava Türleri
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-zinc-500">
                Müvekkil gizliliği ve TBB meslek kuralları gereği taraf isimleri
                paylaşılmaksızın, büromuzda aktif olarak takip edilen başlıca
                dava ve uyuşmazlık kategorileri özetlenmiştir.
              </p>
            </div>

            <div className="divide-y divide-zinc-200">
              {CASE_EXPERIENCES.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:items-start"
                >
                  <div className="lg:col-span-3 space-y-1">
                    <span className="font-mono text-xs text-zinc-400">
                      {item.number}
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
                      {item.category}
                    </p>
                    <p className="text-xs text-zinc-500">{item.court}</p>
                  </div>
                  <div className="lg:col-span-6 space-y-2">
                    <h3 className="font-classic-serif text-xl font-semibold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">
                      {item.scope}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 lg:col-span-3 lg:flex-col lg:items-end">
                    <span className="border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                      {item.statute}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRequestConsultation(item.practiceTitle)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 underline underline-offset-4 hover:text-zinc-600 transition-colors"
                    >
                      Bu konuda görüşme talep et
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: CLEAN PRACTICE AREAS */}
        <section
          id="calisma-alanlari"
          className="border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Faaliyet Alanları
              </p>
              <h2 className="font-classic-serif text-3xl font-semibold text-zinc-950">
                Çalışma Alanlarımız
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-px bg-zinc-200 border border-zinc-200 md:grid-cols-2 lg:grid-cols-3">
              {PRACTICE_AREAS.map((area) => (
                <div
                  key={area.id}
                  className="flex flex-col justify-between bg-white p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span className="font-mono">{area.number}</span>
                      <span>{area.statute}</span>
                    </div>
                    <h3 className="mt-3 font-classic-serif text-xl font-semibold text-zinc-950">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {area.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-zinc-100 pt-4 text-xs text-zinc-600">
                      {area.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 bg-zinc-900" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: SIMPLE 4-STEP PROCESS */}
        <section className="border-b border-zinc-200 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Çalışma Düzeni
              </p>
              <h2 className="font-classic-serif text-3xl font-semibold text-zinc-950">
                Hukuki Süreç Nasıl İşler?
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LEGAL_PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="border-t-2 border-zinc-950 pt-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-mono font-semibold text-zinc-950">
                      {step.number}
                    </span>
                    <span>{step.duration}</span>
                  </div>
                  <h3 className="font-classic-serif text-lg font-semibold text-zinc-950">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: SEO LEGAL ARTICLES */}
        <section
          id="makaleler"
          className="border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Bilgilendirme Rehberleri
                </p>
                <h2 className="font-classic-serif text-3xl font-semibold text-zinc-950">
                  Hukuki Makaleler &amp; Güncel Rehberler
                </h2>
              </div>
              <p className="text-xs text-zinc-500">
                Tam metni okumak için başlığa tıklayınız.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {LEGAL_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  onClick={() => onOpenArticle(article)}
                  className="cursor-pointer flex flex-col justify-between border border-zinc-200 bg-white p-6 hover:border-zinc-950 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-zinc-500">
                      <span className="font-semibold text-zinc-900">
                        {article.category}
                      </span>
                      <span>{article.statuteRef}</span>
                    </div>
                    <h3 className="font-classic-serif text-xl font-semibold leading-snug text-zinc-950">
                      {article.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime} • {article.date}
                    </span>
                    <span className="font-semibold text-zinc-950">Oku →</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ */}
        <section id="sss" className="border-b border-zinc-200 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Temel Bilgiler
              </p>
              <h2 className="font-classic-serif text-3xl font-semibold text-zinc-950">
                Sıkça Sorulan Sorular
              </h2>
            </div>

            <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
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
                      <span className="text-base font-semibold text-zinc-950">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-150 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pt-3 text-sm leading-7 text-zinc-600">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 7: CONTACT & APPOINTMENT */}
        <section id="iletisim" className="bg-zinc-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    Randevu &amp; İletişim
                  </p>
                  <h2 className="font-classic-serif text-3xl font-semibold text-zinc-950">
                    Ön Görüşme İçin Ulaşın
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    Levent ofisimizde yüz yüze veya çevrim içi ön görüşme
                    planlamak için telefonla doğrudan arayabilir ya da formu
                    iletebilirsiniz.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className="flex items-center gap-3 border border-zinc-200 bg-white p-4 hover:border-zinc-950 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-zinc-900" />
                    <div>
                      <p className="text-[11px] text-zinc-500">Telefon</p>
                      <p className="text-sm font-semibold text-zinc-950">
                        {LAWYER_PROFILE.phoneDisplay}
                      </p>
                    </div>
                  </a>
                  <a
                    href={LAWYER_PROFILE.emailHref}
                    className="flex items-center gap-3 border border-zinc-200 bg-white p-4 hover:border-zinc-950 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-zinc-900" />
                    <div>
                      <p className="text-[11px] text-zinc-500">E-posta</p>
                      <p className="text-sm font-semibold text-zinc-950">
                        {LAWYER_PROFILE.email}
                      </p>
                    </div>
                  </a>
                </div>

                <LeventMapPreview theme="classic" />
              </div>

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

      <footer className="border-t border-zinc-200 bg-white pt-10 pb-24 text-zinc-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-4 text-xs leading-relaxed">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5">
            <p className="font-semibold text-zinc-950">
              {LAWYER_PROFILE.fullName} | {LAWYER_PROFILE.firmName}
            </p>
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {LAWYER_PROFILE.fullAddress}
            </p>
          </div>
          <p>{LAWYER_PROFILE.tbbDisclaimer}</p>
          <p className="text-zinc-400">
            © 2026 {LAWYER_PROFILE.firmName} • {LAWYER_PROFILE.barAssociation}{" "}
            Sicil No: {LAWYER_PROFILE.barRegistryNo}
          </p>
        </div>
      </footer>
    </div>
  );
}
