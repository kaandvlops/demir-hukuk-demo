"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Menu,
  X,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Scale,
  Building2,
  Globe,
  Briefcase,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import type { Language } from "@/types/theme";
import {
  CONTACT_DATA,
  MIZAN_CONTENT,
  type LegalArticle,
} from "@/data/mizanContent";
import { MizanContactForm } from "@/components/MizanContactForm";
import { MizanArticleModal } from "@/components/MizanArticleModal";
import { TurkeyFlag, IranFlag } from "@/components/CountryFlags";
import { IciLogoMark } from "@/components/IciLogoMark";
import { LanguageDropdown } from "@/components/HeaderControls";

function CaseIcon({ id, className }: { id: string; className?: string }) {
  const props = { className: className ?? "h-4 w-4", strokeWidth: 1.5 };
  switch (id) {
    case "gayrimenkul-tapu":
      return <Building2 {...props} />;
    case "goc-yabancilar":
      return <Globe {...props} />;
    case "aile-evlilik":
      return <Scale {...props} />;
    case "ticaret-yatirim":
      return <Briefcase {...props} />;
    default:
      return <ShieldCheck {...props} />;
  }
}

export function MizanSite() {
  const [lang, setLang] = useState<Language>("tr");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<LegalArticle | null>(null);
  const [preselectedTopic, setPreselectedTopic] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (urlLang === "tr" || urlLang === "fa" || urlLang === "en") {
        setLang(urlLang);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleLangChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
    setActiveArticle(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", nextLang);
      url.searchParams.delete("tema");
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors
    }
  }, []);

  const handleRequestConsultation = useCallback((topic?: string) => {
    if (topic) setPreselectedTopic(topic);
    setTimeout(() => {
      document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  }, []);

  const content = MIZAN_CONTENT[lang];
  const isPersian = lang === "fa";
  const headingFont = isPersian ? "font-persian font-semibold" : "font-editorial";

  const navLinks = [
    { href: "#egitim", label: content.nav.education },
    { href: "#davalar", label: content.nav.cases },
    { href: "#yazilar", label: content.nav.articles },
    { href: "#iletisim", label: content.nav.contact },
  ];

  return (
    <div
      dir={content.dir}
      lang={lang}
      className={`min-h-screen bg-white text-zinc-950 ${
        isPersian ? "font-persian" : "font-sans"
      }`}
    >
      {/* PURE WHITE, SPACIOUS HEADER — ZERO TRUNCATION ON MOBILE OR DESKTOP */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-4 px-4 py-3.5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <IciLogoMark className="h-8 w-8 sm:h-9 sm:w-9 text-zinc-950" />
            <span className="hidden sm:block h-6 w-px bg-zinc-200" />
            <div>
              <div className="flex items-baseline gap-2">
                <span className="hidden sm:inline text-xs font-bold tracking-[0.14em] text-zinc-950">
                  I.C.I
                </span>
                <span
                  className={`text-base font-semibold leading-tight text-zinc-950 sm:text-lg whitespace-nowrap ${headingFont}`}
                >
                  {content.brand.name}
                </span>
              </div>
              <p className="hidden xl:block text-xs text-zinc-600 whitespace-nowrap">
                International Investment Consultant Lawyer
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Menu">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-zinc-700 hover:text-zinc-950 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Compact Right Controls: Language Dropdown + Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageDropdown lang={lang} onChange={handleLangChange} />

            <a
              href="#iletisim"
              className="hidden lg:inline-flex h-10 items-center whitespace-nowrap bg-zinc-950 px-4 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
            >
              {content.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-zinc-300 text-zinc-900"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Spacious Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav className="border-t border-zinc-200 bg-white px-5 py-4 lg:hidden">
            <div className="flex flex-col divide-y divide-zinc-200">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 text-base font-medium text-zinc-800 hover:text-zinc-950"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#iletisim"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center bg-zinc-950 py-3.5 text-base font-medium text-white"
                >
                  {content.nav.cta}
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 1. EXECUTIVE INTRODUCTION — Direct, Calm, Informative Partner Profile */}
        <section className="border-b border-zinc-200 py-10 sm:py-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Calm Executive Profile, Direct Explanation & Quick Facts */}
              <div className="space-y-6 lg:col-span-7">
                <div className="space-y-2 border-b border-zinc-200 pb-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    {content.hero.eyebrow}
                  </p>
                  <h1
                    className={`text-3xl font-semibold leading-tight text-zinc-950 sm:text-4xl ${headingFont}`}
                  >
                    {content.brand.name}
                  </h1>
                  <p className="text-base font-medium text-zinc-700 sm:text-lg">
                    {content.hero.subtitle}
                  </p>
                </div>

                <div className="space-y-4 text-[15px] leading-8 text-zinc-700 sm:text-base sm:leading-8">
                  {content.hero.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Structured 2x2 Quick Facts Grid */}
                <div className="grid grid-cols-1 gap-x-6 gap-y-4 border-y border-zinc-200 py-5 sm:grid-cols-2">
                  {content.hero.quickFacts.map((fact, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        {fact.label}
                      </p>
                      <p className="text-[15px] font-medium leading-snug text-zinc-950">
                        {fact.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Direct Contact Buttons */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <a
                    href="#iletisim"
                    className="inline-flex min-h-[48px] items-center justify-center bg-zinc-950 px-7 py-3 text-sm font-medium text-white hover:bg-zinc-800 transition-colors sm:text-[15px]"
                  >
                    {content.hero.primaryCta}
                  </a>
                  <a
                    href={CONTACT_DATA.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-zinc-300 bg-white px-6 py-3 text-sm font-medium text-zinc-900 hover:border-zinc-950 transition-colors sm:text-[15px]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                    <span dir="ltr">{CONTACT_DATA.trPhoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Right: Real Kazım Bey Office Portrait */}
              <div className="lg:col-span-5">
                <figure className="mx-auto max-w-md lg:max-w-none border border-zinc-200 bg-white">
                  <div className="relative aspect-[4/4.7] w-full overflow-hidden">
                    <Image
                      src="/images/kazim-dehghan.jpg"
                      alt={`${content.brand.name} — I.C.I`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-[70%_20%]"
                    />
                  </div>
                  <figcaption className="border-t border-zinc-200 px-4 py-3.5 text-sm text-zinc-700">
                    <span className="font-semibold text-zinc-950">
                      {content.brand.name}
                    </span>
                    <span className="mx-2 text-zinc-400">—</span>
                    <span>{content.hero.portraitCaptionRole}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 2. EDUCATION & WORKING STYLE */}
        <section
          id="egitim"
          className="scroll-mt-20 border-b border-zinc-200 bg-[#FAFAFA] py-14 sm:py-22"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
              <div className="space-y-3.5 md:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  {content.educationSection.eyebrow}
                </p>
                <h2
                  className={`text-3xl leading-tight text-zinc-950 sm:text-4xl ${headingFont}`}
                >
                  {content.educationSection.heading}
                </h2>
                <p className="text-base leading-8 text-zinc-700">
                  {content.educationSection.intro}
                </p>
              </div>

              {/* Official I.C.I Seal */}
              <div className="md:col-span-4">
                <div className="mx-auto max-w-[180px] md:ms-auto md:me-0 border border-zinc-200 bg-white">
                  <div className="relative aspect-square w-full overflow-hidden">
                    <Image
                      src="/images/ici-seal.png"
                      alt="I.C.I — International Investment Consultant Lawyer"
                      fill
                      sizes="180px"
                      className="object-cover grayscale-[45%] contrast-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {content.educationSection.records.map((rec, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-2.5 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="text-sm font-semibold text-zinc-500 sm:col-span-3">
                    {rec.period}
                  </div>
                  <div className="space-y-1.5 sm:col-span-9">
                    <h3
                      className={`text-xl text-zinc-950 sm:text-2xl ${headingFont}`}
                    >
                      {rec.institution}
                    </h3>
                    <p className="text-sm font-semibold text-zinc-800">
                      {rec.program}
                    </p>
                    <p className="pt-1 text-[15px] leading-8 text-zinc-700 sm:text-base">
                      {rec.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Key Research & Experience Topics */}
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                {content.educationSection.researchLabel}
              </p>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {content.educationSection.researchTopics.map((topic, idx) => (
                  <p
                    key={idx}
                    className="border-s-2 border-zinc-300 ps-4 py-0.5 text-[15px] leading-7 text-zinc-700"
                  >
                    {topic}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. HOW I CAN HELP — CLEAR HAIRLINE ROWS */}
        <section id="davalar" className="scroll-mt-20 border-b border-zinc-200 py-14 sm:py-22">
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  {content.casesSection.eyebrow}
                </p>
                <h2
                  className={`text-3xl leading-tight text-zinc-950 sm:text-4xl ${headingFont}`}
                >
                  {content.casesSection.heading}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-zinc-600">
                {content.casesSection.note}
              </p>
            </div>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {content.casesSection.items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-6"
                >
                  <div className="space-y-1.5 lg:col-span-3">
                    <div className="inline-flex items-center gap-2 text-zinc-700">
                      <CaseIcon id={item.id} className="h-4 w-4" />
                      <span className="font-mono text-sm font-medium">
                        {item.number}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-600">{item.jurisdiction}</p>
                  </div>

                  <div className="space-y-3.5 lg:col-span-9">
                    <h3
                      className={`text-2xl leading-snug text-zinc-950 sm:text-[26px] ${headingFont}`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-8 text-zinc-700 sm:text-base">
                      {item.summary}
                    </p>
                    <ul className="space-y-2 pt-1 text-[15px] leading-7 text-zinc-700">
                      {item.points.map((pt, i) => (
                        <li key={i}>— {pt}</li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleRequestConsultation(item.title)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 underline underline-offset-4 hover:opacity-70 transition-opacity"
                      >
                        <span>{content.casesSection.inquireLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. PRACTICAL GUIDES */}
        <section
          id="yazilar"
          className="scroll-mt-20 border-b border-zinc-200 bg-[#FAFAFA] py-14 sm:py-22"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  {content.articlesSection.eyebrow}
                </p>
                <h2
                  className={`text-3xl leading-tight text-zinc-950 sm:text-4xl ${headingFont}`}
                >
                  {content.articlesSection.heading}
                </h2>
              </div>
              <p className="text-sm text-zinc-600">
                {content.articlesSection.hint}
              </p>
            </div>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {content.articlesSection.items.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setActiveArticle(article)}
                  className="cursor-pointer grid grid-cols-1 gap-3 py-7 px-2 hover:bg-white transition-colors lg:grid-cols-12 lg:items-center"
                >
                  <div className="text-sm lg:col-span-3 space-y-1 text-zinc-600">
                    <p className="inline-flex items-center gap-1.5 font-semibold text-zinc-950">
                      <BookOpen className="h-4 w-4 text-zinc-500" strokeWidth={1.6} />
                      <span>{article.category}</span>
                    </p>
                    <p>{article.readTime}</p>
                  </div>
                  <div className="space-y-2 lg:col-span-7">
                    <h3
                      className={`text-xl leading-snug text-zinc-950 sm:text-2xl ${headingFont}`}
                    >
                      {article.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-zinc-700">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="pt-1 lg:pt-0 lg:col-span-2 lg:text-end">
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-zinc-950">
                      {content.articlesSection.readLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. DIRECT CONTACT */}
        <section id="iletisim" className="scroll-mt-20 py-14 sm:py-22">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    {content.contactSection.eyebrow}
                  </p>
                  <h2
                    className={`text-3xl leading-tight text-zinc-950 sm:text-4xl ${headingFont}`}
                  >
                    {content.contactSection.heading}
                  </h2>
                  <p className="text-base leading-8 text-zinc-700">
                    {content.contactSection.lead}
                  </p>
                </div>

                <div className="divide-y divide-zinc-200 border-y border-zinc-200 text-base">
                  <div className="py-5 space-y-2.5">
                    <p className="inline-flex items-center gap-2 text-sm text-zinc-600">
                      <TurkeyFlag className="h-3.5 w-5" />
                      <span>{content.contactSection.trLineLabel}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={CONTACT_DATA.trPhoneHref}
                        dir="ltr"
                        className="inline-flex items-center gap-2 font-semibold text-zinc-950 hover:underline"
                      >
                        <Phone className="h-4 w-4 text-zinc-600" strokeWidth={1.6} />
                        <span>{CONTACT_DATA.trPhoneDisplay}</span>
                      </a>
                      <a
                        href={CONTACT_DATA.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-800 underline underline-offset-4 hover:text-zinc-950"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                        <span>{content.contactSection.whatsappLabel}</span>
                      </a>
                    </div>
                  </div>

                  <div className="py-5 space-y-2.5">
                    <p className="inline-flex items-center gap-2 text-sm text-zinc-600">
                      <IranFlag className="h-3.5 w-5" />
                      <span>{content.contactSection.irLinesLabel}</span>
                    </p>
                    <div className="flex flex-col gap-2" dir="ltr">
                      <a
                        href={CONTACT_DATA.irPhone1Href}
                        className="inline-flex w-fit items-center gap-2 font-semibold text-zinc-950 hover:underline"
                      >
                        <Phone className="h-4 w-4 text-zinc-600" strokeWidth={1.6} />
                        <span>{CONTACT_DATA.irPhone1Display}</span>
                      </a>
                      <a
                        href={CONTACT_DATA.irPhone2Href}
                        className="inline-flex w-fit items-center gap-2 font-semibold text-zinc-950 hover:underline"
                      >
                        <Phone className="h-4 w-4 text-zinc-600" strokeWidth={1.6} />
                        <span>{CONTACT_DATA.irPhone2Display}</span>
                      </a>
                    </div>
                  </div>

                  <div className="py-5 space-y-2">
                    <p className="inline-flex items-center gap-2 text-sm text-zinc-600">
                      <Mail className="h-4 w-4 text-zinc-600" strokeWidth={1.6} />
                      <span>{content.contactSection.emailLabel}</span>
                    </p>
                    <div className="flex flex-col gap-1.5" dir="ltr">
                      <a
                        href={`mailto:${CONTACT_DATA.emailPrimary}`}
                        className="w-fit font-medium text-zinc-950 hover:underline"
                      >
                        {CONTACT_DATA.emailPrimary}
                      </a>
                      <a
                        href={`mailto:${CONTACT_DATA.emailSecondary}`}
                        className="w-fit text-sm text-zinc-700 hover:underline"
                      >
                        {CONTACT_DATA.emailSecondary}
                      </a>
                    </div>
                  </div>

                  <div className="py-5 space-y-1.5">
                    <p className="inline-flex items-center gap-2 text-sm text-zinc-600">
                      <Clock className="h-4 w-4 text-zinc-600" strokeWidth={1.6} />
                      <span>{content.contactSection.hoursLabel}</span>
                    </p>
                    <p className="text-[15px] text-zinc-800">
                      {content.contactSection.hoursValue}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <MizanContactForm
                  content={content}
                  preselectedTopic={preselectedTopic}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CLEAN WHITE FOOTER */}
      <footer className="border-t border-zinc-200 bg-[#FAFAFA] py-10">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-4 text-sm leading-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <IciLogoMark className="h-8 w-8 text-zinc-950" />
              <div>
                <p className="font-semibold text-zinc-950">
                  {content.footer.copyright}
                </p>
                <p className="text-xs text-zinc-600">
                  I.C.I — International Investment Consultant Lawyer
                </p>
              </div>
            </div>
            <p className="text-xs font-medium text-zinc-600">
              {content.brand.location}
            </p>
          </div>
          <p className="text-xs leading-6 text-zinc-600">
            {content.footer.disclaimer}
          </p>
        </div>
      </footer>

      <MizanArticleModal
        article={activeArticle}
        content={content}
        lang={lang}
        onClose={() => setActiveArticle(null)}
        onRequestConsultation={handleRequestConsultation}
      />
    </div>
  );
}
