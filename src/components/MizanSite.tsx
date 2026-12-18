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
import type { Language, MonochromeTone } from "@/types/theme";
import {
  CONTACT_DATA,
  MIZAN_CONTENT,
  type LegalArticle,
} from "@/data/mizanContent";
import { MizanContactForm } from "@/components/MizanContactForm";
import { MizanArticleModal } from "@/components/MizanArticleModal";
import { TurkeyFlag, IranFlag } from "@/components/CountryFlags";
import { IciLogoMark } from "@/components/IciLogoMark";
import { LanguageDropdown, ToneDropdown } from "@/components/HeaderControls";

function CaseIcon({ id, className }: { id: string; className?: string }) {
  const props = { className: className ?? "h-4 w-4", strokeWidth: 1.4 };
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
  const [tone, setTone] = useState<MonochromeTone>("white");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<LegalArticle | null>(null);
  const [preselectedTopic, setPreselectedTopic] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      const urlTone = params.get("tema");
      if (urlLang === "tr" || urlLang === "fa" || urlLang === "en") {
        setLang(urlLang);
      }
      if (urlTone === "white" || urlTone === "gray" || urlTone === "black") {
        setTone(urlTone);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const syncUrl = useCallback((nextLang: Language, nextTone: MonochromeTone) => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", nextLang);
      url.searchParams.set("tema", nextTone);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors
    }
  }, []);

  const handleLangChange = (nextLang: Language) => {
    setLang(nextLang);
    setActiveArticle(null);
    syncUrl(nextLang, tone);
  };

  const handleToneChange = (nextTone: MonochromeTone) => {
    setTone(nextTone);
    syncUrl(lang, nextTone);
  };

  const handleRequestConsultation = useCallback((topic?: string) => {
    if (topic) setPreselectedTopic(topic);
    setTimeout(() => {
      document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  }, []);

  const content = MIZAN_CONTENT[lang];
  const isPersian = lang === "fa";
  const isDark = tone === "black";

  const theme = {
    white: {
      pageBg: "bg-white text-zinc-950",
      bandBg: "bg-[#FAFAFA]",
      headerBg: "bg-white/95 border-zinc-200",
      border: "border-zinc-200",
      divide: "divide-zinc-200",
      heading: "text-zinc-950",
      body: "text-zinc-600",
      muted: "text-zinc-500",
      primaryBtn: "bg-zinc-950 text-white hover:bg-zinc-800",
      secondaryBtn:
        "border border-zinc-300 text-zinc-900 hover:border-zinc-950 bg-white",
      surface: "bg-white border-zinc-200",
      hoverRow: "hover:bg-zinc-50/90",
    },
    gray: {
      pageBg: "bg-[#F3F3F3] text-zinc-950",
      bandBg: "bg-[#EBEBEB]",
      headerBg: "bg-[#F3F3F3]/95 border-zinc-300",
      border: "border-zinc-300",
      divide: "divide-zinc-300",
      heading: "text-zinc-950",
      body: "text-zinc-700",
      muted: "text-zinc-500",
      primaryBtn: "bg-zinc-900 text-white hover:bg-zinc-800",
      secondaryBtn:
        "border border-zinc-400 text-zinc-900 hover:border-zinc-950 bg-white/80",
      surface: "bg-white border-zinc-300/80",
      hoverRow: "hover:bg-white/60",
    },
    black: {
      pageBg: "bg-[#0A0A0B] text-zinc-100",
      bandBg: "bg-[#111113]",
      headerBg: "bg-[#0A0A0B]/95 border-zinc-800",
      border: "border-zinc-800",
      divide: "divide-zinc-800",
      heading: "text-white",
      body: "text-zinc-400",
      muted: "text-zinc-500",
      primaryBtn: "bg-white text-zinc-950 hover:bg-zinc-200",
      secondaryBtn:
        "border border-zinc-700 text-zinc-200 hover:border-white hover:text-white",
      surface: "bg-[#111113] border-zinc-800",
      hoverRow: "hover:bg-white/[0.025]",
    },
  }[tone];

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
      className={`min-h-screen ${theme.pageBg} ${
        isPersian ? "font-persian" : "font-sans"
      }`}
    >
      {/* ULTRA-CLEAN SINGLE-ROW HEADER WITH VECTOR I.C.I EMBLEM & COMPACT DROPDOWNS */}
      <header className={`sticky top-0 z-30 border-b backdrop-blur-sm ${theme.headerBg}`}>
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          {/* Brand Lockup */}
          <a href="#" className="flex items-center gap-3 min-w-0">
            <IciLogoMark className={`h-8 w-8 ${theme.heading}`} />
            <span className={`h-5 w-px shrink-0 ${isDark ? "bg-zinc-800" : "bg-zinc-200"}`} />
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className={`text-xs font-bold tracking-[0.16em] ${theme.heading}`}>
                  I.C.I
                </span>
                <span className={`text-sm font-medium truncate ${headingFont} ${theme.heading}`}>
                  {content.brand.name}
                </span>
              </div>
              <p className={`hidden sm:block text-[10px] tracking-wide truncate ${theme.muted}`}>
                International Investment Consultant Lawyer
              </p>
            </div>
          </a>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Menu">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs font-medium transition-colors ${theme.body} hover:${theme.heading}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Compact Right Controls: Language Dropdown + Tone Dropdown + CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageDropdown
              lang={lang}
              isDark={isDark}
              onChange={handleLangChange}
            />
            <ToneDropdown
              tone={tone}
              toneLabels={content.tones}
              switcherLabel={content.toneSwitcherLabel}
              isDark={isDark}
              onChange={handleToneChange}
            />
            <a
              href="#iletisim"
              className={`hidden lg:inline-flex items-center px-3.5 py-1.5 text-xs font-medium transition-colors ${theme.primaryBtn}`}
            >
              {content.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`md:hidden border p-1.5 ${theme.border} ${theme.heading}`}
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className={`border-t px-5 py-3 md:hidden ${theme.border} ${theme.pageBg}`}>
            <div className={`flex flex-col divide-y ${theme.divide}`}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 text-sm ${theme.body}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 1. HERO — Calm Architectural Balance, Portrait Properly Framed, Hairline Credentials */}
        <section className={`border-b py-14 sm:py-22 ${theme.border}`}>
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-7 lg:col-span-7">
                <p className={`text-[11px] font-medium tracking-[0.18em] uppercase ${theme.muted}`}>
                  {content.hero.eyebrow}
                </p>

                <h1
                  className={`text-3xl leading-[1.18] tracking-tight sm:text-5xl ${headingFont} ${theme.heading}`}
                >
                  {content.hero.headline}
                </h1>

                <p className={`text-sm leading-8 sm:text-base ${theme.body}`}>
                  {content.hero.lead}
                </p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <a
                    href="#iletisim"
                    className={`inline-flex items-center justify-center px-6 py-3.5 text-xs font-medium tracking-wide transition-colors ${theme.primaryBtn}`}
                  >
                    {content.hero.primaryCta}
                  </a>
                  <a
                    href={CONTACT_DATA.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium transition-colors ${theme.secondaryBtn}`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span dir="ltr">{CONTACT_DATA.trPhoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Real Kazım Bey Office Portrait — Balanced Subject Framing */}
              <div className="lg:col-span-5">
                <figure className={`mx-auto max-w-xs sm:max-w-sm lg:max-w-none border ${theme.surface}`}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src="/images/kazim-dehghan.jpg"
                      alt={`${content.brand.name} — I.C.I International Investment Consultant Lawyer`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover object-[70%_20%]"
                    />
                  </div>
                  <figcaption className={`border-t px-4 py-3 text-xs ${theme.border}`}>
                    <span className={`font-medium ${theme.heading}`}>
                      {content.brand.name}
                    </span>
                    <span className={`mx-2 ${theme.muted}`}>—</span>
                    <span className={theme.muted}>
                      {content.hero.portraitCaptionRole}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Clean Hairline-Divided 3-Column Credentials Bar */}
            <div
              className={`mt-14 grid grid-cols-1 border-t sm:grid-cols-3 sm:divide-x ${theme.border} ${theme.divide}`}
            >
              {content.hero.credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className={`py-5 sm:py-6 ${
                    idx === 0
                      ? "sm:pe-6"
                      : idx === 1
                      ? "sm:px-6 border-t sm:border-t-0"
                      : "sm:ps-6 border-t sm:border-t-0"
                  } ${theme.border}`}
                >
                  <p className={`text-[11px] uppercase tracking-wider ${theme.muted}`}>
                    {cred.label}
                  </p>
                  <p className={`mt-1 text-sm font-medium ${theme.heading}`}>
                    {cred.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. EDUCATION & ACADEMIC BACKGROUND — Pure Hairline Ledger + Official Seal */}
        <section
          id="egitim"
          className={`border-b py-16 sm:py-22 ${theme.bandBg} ${theme.border}`}
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
              <div className="space-y-3 md:col-span-8">
                <p className={`text-[11px] font-medium uppercase tracking-[0.18em] ${theme.muted}`}>
                  {content.educationSection.eyebrow}
                </p>
                <h2
                  className={`text-2xl sm:text-4xl ${headingFont} ${theme.heading}`}
                >
                  {content.educationSection.heading}
                </h2>
                <p className={`text-sm leading-8 ${theme.body}`}>
                  {content.educationSection.intro}
                </p>
              </div>

              {/* Official I.C.I Stamp Seal (Monochrome-Harmonized) */}
              <div className="md:col-span-4">
                <div className={`mx-auto max-w-[180px] md:ms-auto md:me-0 border ${theme.surface}`}>
                  <div className="relative aspect-square w-full overflow-hidden">
                    <Image
                      src="/images/ici-seal.png"
                      alt="I.C.I — International Investment Consultant Lawyer Seal"
                      fill
                      sizes="180px"
                      className="object-cover grayscale-[45%] contrast-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className={`divide-y border-y ${theme.border} ${theme.divide}`}>
              {content.educationSection.records.map((rec, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className={`text-xs font-medium sm:col-span-3 ${theme.muted}`}>
                    {rec.period}
                  </div>
                  <div className="space-y-1.5 sm:col-span-9">
                    <h3
                      className={`text-lg sm:text-xl ${headingFont} ${theme.heading}`}
                    >
                      {rec.institution}
                    </h3>
                    <p className={`text-xs font-medium ${theme.heading}`}>
                      {rec.program}
                    </p>
                    <p className={`pt-1 text-sm leading-7 ${theme.body}`}>
                      {rec.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Academic Research Papers — Clean Hairline Grid */}
            <div className="space-y-4">
              <p className={`text-[11px] font-medium uppercase tracking-[0.18em] ${theme.muted}`}>
                {content.educationSection.researchLabel}
              </p>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {content.educationSection.researchTopics.map((topic, idx) => (
                  <p
                    key={idx}
                    className={`border-s ps-4 py-0.5 text-sm leading-7 ${theme.border} ${theme.body}`}
                  >
                    {topic}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. HANDLED CASES & CORE PRACTICE MATTERS — Crisp Hairline Rows */}
        <section id="davalar" className={`border-b py-16 sm:py-22 ${theme.border}`}>
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="space-y-2.5">
                <p className={`text-[11px] font-medium uppercase tracking-[0.18em] ${theme.muted}`}>
                  {content.casesSection.eyebrow}
                </p>
                <h2
                  className={`text-2xl sm:text-4xl ${headingFont} ${theme.heading}`}
                >
                  {content.casesSection.heading}
                </h2>
              </div>
              <p className={`max-w-sm text-xs leading-6 ${theme.muted}`}>
                {content.casesSection.note}
              </p>
            </div>

            <div className={`divide-y border-y ${theme.border} ${theme.divide}`}>
              {content.casesSection.items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-6"
                >
                  <div className="space-y-1.5 lg:col-span-3">
                    <div className={`inline-flex items-center gap-2 ${theme.muted}`}>
                      <CaseIcon id={item.id} className="h-4 w-4" />
                      <span className="font-mono text-xs">{item.number}</span>
                    </div>
                    <p className={`text-xs leading-6 ${theme.muted}`}>
                      {item.jurisdiction}
                    </p>
                  </div>

                  <div className="space-y-3 lg:col-span-9">
                    <h3
                      className={`text-xl sm:text-2xl ${headingFont} ${theme.heading}`}
                    >
                      {item.title}
                    </h3>
                    <p className={`text-sm leading-7 ${theme.body}`}>
                      {item.summary}
                    </p>
                    <ul className={`space-y-1.5 pt-1 text-xs leading-6 ${theme.body}`}>
                      {item.points.map((pt, i) => (
                        <li key={i}>— {pt}</li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleRequestConsultation(item.title)}
                        className={`inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 transition-opacity hover:opacity-70 ${theme.heading}`}
                      >
                        <span>{content.casesSection.inquireLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SELECTED LEGAL ARTICLES — Editorial Hairline Index */}
        <section
          id="yazilar"
          className={`border-b py-16 sm:py-22 ${theme.bandBg} ${theme.border}`}
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className={`text-[11px] font-medium uppercase tracking-[0.18em] ${theme.muted}`}>
                  {content.articlesSection.eyebrow}
                </p>
                <h2
                  className={`text-2xl sm:text-4xl ${headingFont} ${theme.heading}`}
                >
                  {content.articlesSection.heading}
                </h2>
              </div>
              <p className={`text-xs ${theme.muted}`}>
                {content.articlesSection.hint}
              </p>
            </div>

            <div className={`divide-y border-y ${theme.border} ${theme.divide}`}>
              {content.articlesSection.items.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setActiveArticle(article)}
                  className={`cursor-pointer grid grid-cols-1 gap-3 py-6 px-2 transition-colors lg:grid-cols-12 lg:items-center ${theme.hoverRow}`}
                >
                  <div className={`text-xs lg:col-span-3 space-y-1 ${theme.muted}`}>
                    <p className={`inline-flex items-center gap-1.5 font-medium ${theme.heading}`}>
                      <BookOpen className="h-3.5 w-3.5 opacity-60" strokeWidth={1.5} />
                      <span>{article.category}</span>
                    </p>
                    <p>{article.readTime}</p>
                  </div>
                  <div className="space-y-1.5 lg:col-span-7">
                    <h3
                      className={`text-lg sm:text-xl leading-snug ${headingFont} ${theme.heading}`}
                    >
                      {article.title}
                    </h3>
                    <p className={`text-xs leading-6 ${theme.body}`}>
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="lg:col-span-2 lg:text-end">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${theme.heading}`}
                    >
                      {content.articlesSection.readLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CONTACT & DIRECT CONSULTATION */}
        <section id="iletisim" className="py-16 sm:py-22">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div className="space-y-3">
                  <p className={`text-[11px] font-medium uppercase tracking-[0.18em] ${theme.muted}`}>
                    {content.contactSection.eyebrow}
                  </p>
                  <h2
                    className={`text-2xl sm:text-4xl ${headingFont} ${theme.heading}`}
                  >
                    {content.contactSection.heading}
                  </h2>
                  <p className={`text-sm leading-7 ${theme.body}`}>
                    {content.contactSection.lead}
                  </p>
                </div>

                <div className={`divide-y border-y text-sm ${theme.border} ${theme.divide}`}>
                  <div className="py-4 space-y-2">
                    <p className={`inline-flex items-center gap-2 text-xs ${theme.muted}`}>
                      <TurkeyFlag className="h-3 w-4.5" />
                      <span>{content.contactSection.trLineLabel}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={CONTACT_DATA.trPhoneHref}
                        dir="ltr"
                        className={`inline-flex items-center gap-1.5 font-medium hover:underline ${theme.heading}`}
                      >
                        <Phone className="h-3.5 w-3.5 opacity-60" strokeWidth={1.6} />
                        <span>{CONTACT_DATA.trPhoneDisplay}</span>
                      </a>
                      <a
                        href={CONTACT_DATA.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-xs underline underline-offset-4 ${theme.body}`}
                      >
                        <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>{content.contactSection.whatsappLabel}</span>
                      </a>
                    </div>
                  </div>

                  <div className="py-4 space-y-2">
                    <p className={`inline-flex items-center gap-2 text-xs ${theme.muted}`}>
                      <IranFlag className="h-3 w-4.5" />
                      <span>{content.contactSection.irLinesLabel}</span>
                    </p>
                    <div className="flex flex-col gap-1.5" dir="ltr">
                      <a
                        href={CONTACT_DATA.irPhone1Href}
                        className={`inline-flex w-fit items-center gap-1.5 font-medium hover:underline ${theme.heading}`}
                      >
                        <Phone className="h-3.5 w-3.5 opacity-60" strokeWidth={1.6} />
                        <span>{CONTACT_DATA.irPhone1Display}</span>
                      </a>
                      <a
                        href={CONTACT_DATA.irPhone2Href}
                        className={`inline-flex w-fit items-center gap-1.5 font-medium hover:underline ${theme.heading}`}
                      >
                        <Phone className="h-3.5 w-3.5 opacity-60" strokeWidth={1.6} />
                        <span>{CONTACT_DATA.irPhone2Display}</span>
                      </a>
                    </div>
                  </div>

                  <div className="py-4 space-y-2">
                    <p className={`inline-flex items-center gap-2 text-xs ${theme.muted}`}>
                      <Mail className="h-3.5 w-3.5 opacity-70" strokeWidth={1.6} />
                      <span>{content.contactSection.emailLabel}</span>
                    </p>
                    <div className="flex flex-col gap-1" dir="ltr">
                      <a
                        href={`mailto:${CONTACT_DATA.emailPrimary}`}
                        className={`w-fit hover:underline ${theme.heading}`}
                      >
                        {CONTACT_DATA.emailPrimary}
                      </a>
                      <a
                        href={`mailto:${CONTACT_DATA.emailSecondary}`}
                        className={`w-fit text-xs hover:underline ${theme.body}`}
                      >
                        {CONTACT_DATA.emailSecondary}
                      </a>
                    </div>
                  </div>

                  <div className="py-4 space-y-1.5">
                    <p className={`inline-flex items-center gap-2 text-xs ${theme.muted}`}>
                      <Clock className="h-3.5 w-3.5 opacity-70" strokeWidth={1.6} />
                      <span>{content.contactSection.hoursLabel}</span>
                    </p>
                    <p className={theme.body}>
                      {content.contactSection.hoursValue}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <MizanContactForm
                  content={content}
                  tone={tone}
                  preselectedTopic={preselectedTopic}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET, COMPLETELY UNOBSTRUCTED FOOTER */}
      <footer className={`border-t py-10 ${theme.border} ${theme.bandBg}`}>
        <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-4 text-xs leading-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <IciLogoMark className={`h-7 w-7 ${theme.heading}`} />
              <div>
                <p className={`font-medium ${theme.heading}`}>
                  {content.footer.copyright}
                </p>
                <p className={`text-[11px] ${theme.muted}`}>
                  I.C.I — International Investment Consultant Lawyer
                </p>
              </div>
            </div>
            <p className={`text-[11px] ${theme.muted}`}>
              {content.brand.location}
            </p>
          </div>
          <p className={theme.muted}>{content.footer.disclaimer}</p>
        </div>
      </footer>

      <MizanArticleModal
        article={activeArticle}
        content={content}
        lang={lang}
        tone={tone}
        onClose={() => setActiveArticle(null)}
        onRequestConsultation={handleRequestConsultation}
      />
    </div>
  );
}
