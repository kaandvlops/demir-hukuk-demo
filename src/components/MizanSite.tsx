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
  GraduationCap,
  Award,
  Languages,
  Scale,
  Building2,
  Globe,
  Briefcase,
  ShieldCheck,
  FileText,
  BookOpen,
  Calendar,
  Check,
  Sun,
  Contrast,
  Moon,
  Landmark,
} from "lucide-react";
import {
  LANGUAGE_OPTIONS,
  type Language,
  type MonochromeTone,
} from "@/types/theme";
import {
  CONTACT_DATA,
  MIZAN_CONTENT,
  type LegalArticle,
} from "@/data/mizanContent";
import { MizanContactForm } from "@/components/MizanContactForm";
import { MizanArticleModal } from "@/components/MizanArticleModal";
import {
  TurkeyFlag,
  IranFlag,
  UkFlag,
  LanguageFlag,
} from "@/components/CountryFlags";
import { IciLogoMark } from "@/components/IciLogoMark";

const TONE_KEYS: MonochromeTone[] = ["white", "gray", "black"];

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

function CaseFlags({ id }: { id: string }) {
  if (id === "gayrimenkul-tapu" || id === "goc-yabancilar") {
    return (
      <span className="inline-flex items-center gap-1.5">
        <TurkeyFlag className="h-3 w-4.5" />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5">
      <TurkeyFlag className="h-3 w-4.5" />
      <IranFlag className="h-3 w-4.5" />
    </span>
  );
}

function EducationIcon({ idx, className }: { idx: number; className?: string }) {
  const props = { className: className ?? "h-4 w-4", strokeWidth: 1.5 };
  if (idx === 0) return <GraduationCap {...props} />;
  if (idx === 1) return <Landmark {...props} />;
  return <Briefcase {...props} />;
}

function ToneIcon({ tone }: { tone: MonochromeTone }) {
  if (tone === "white") return <Sun className="h-3 w-3" strokeWidth={1.8} />;
  if (tone === "gray") return <Contrast className="h-3 w-3" strokeWidth={1.8} />;
  return <Moon className="h-3 w-3" strokeWidth={1.8} />;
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
      heading: "text-zinc-950",
      body: "text-zinc-600",
      muted: "text-zinc-500",
      iconBox: "border-zinc-200 bg-zinc-50 text-zinc-800",
      primaryBtn: "bg-zinc-950 text-white hover:bg-zinc-800",
      secondaryBtn:
        "border border-zinc-300 text-zinc-900 hover:border-zinc-950 bg-white",
      surface: "bg-white border-zinc-200",
      hoverRow: "hover:bg-zinc-50",
    },
    gray: {
      pageBg: "bg-[#F2F2F2] text-zinc-950",
      bandBg: "bg-[#EAEAEA]",
      headerBg: "bg-[#F2F2F2]/95 border-zinc-300",
      border: "border-zinc-300",
      heading: "text-zinc-950",
      body: "text-zinc-700",
      muted: "text-zinc-500",
      iconBox: "border-zinc-300 bg-white text-zinc-800",
      primaryBtn: "bg-zinc-900 text-white hover:bg-zinc-800",
      secondaryBtn:
        "border border-zinc-400 text-zinc-900 hover:border-zinc-950 bg-white/80",
      surface: "bg-white border-zinc-300/80",
      hoverRow: "hover:bg-white/70",
    },
    black: {
      pageBg: "bg-[#0A0A0B] text-zinc-100",
      bandBg: "bg-[#111113]",
      headerBg: "bg-[#0A0A0B]/95 border-zinc-800",
      border: "border-zinc-800",
      heading: "text-white",
      body: "text-zinc-400",
      muted: "text-zinc-500",
      iconBox: "border-zinc-800 bg-[#141416] text-zinc-200",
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
      {/* CLEAN SINGLE-ROW HEADER WITH I.C.I LOGO & FLAG LANGUAGE SWITCHER */}
      <header className={`sticky top-0 z-30 border-b backdrop-blur-sm ${theme.headerBg}`}>
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <IciLogoMark size="sm" isDark={isDark} />
            <div className="min-w-0">
              <p
                className={`text-sm font-semibold leading-tight sm:text-base truncate ${headingFont} ${theme.heading}`}
              >
                {content.brand.name}
              </p>
              <p className={`mt-0.5 text-[10px] sm:text-[11px] truncate ${theme.muted}`}>
                I.C.I • International Investment Consultant Lawyer
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Menu">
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

          {/* Flag Language Switcher (TR | فارسی | EN) + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className={`inline-flex items-center border text-[11px] ${theme.border}`}
              role="group"
              aria-label="Dil seçimi / Language / زبان"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const active = option.id === lang;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleLangChange(option.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 px-2 py-1.5 sm:px-2.5 font-medium transition-colors ${
                      active
                        ? isDark
                          ? "bg-white text-zinc-950"
                          : "bg-zinc-950 text-white"
                        : `${theme.muted} hover:${theme.heading}`
                    } ${option.id === "fa" ? "font-persian" : ""}`}
                  >
                    <LanguageFlag lang={option.id} className="h-3 w-4" />
                    <span className="hidden xs:inline sm:inline">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`lg:hidden border p-1.5 ${theme.border} ${theme.heading}`}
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
          <nav className={`border-t px-5 py-4 lg:hidden ${theme.border} ${theme.pageBg}`}>
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`border-b py-3 text-sm ${theme.border} ${theme.body}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 1. HERO — Real Kazım Bey Portrait + I.C.I Identity + Flags & Icons */}
        <section className={`border-b py-14 sm:py-22 ${theme.border}`}>
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Scale className={`h-3.5 w-3.5 ${theme.muted}`} strokeWidth={1.6} />
                  <p className={`text-xs tracking-wider uppercase ${theme.muted}`}>
                    {content.hero.eyebrow}
                  </p>
                </div>

                <h1
                  className={`text-3xl leading-[1.2] tracking-tight sm:text-5xl ${headingFont} ${theme.heading}`}
                >
                  {content.hero.headline}
                </h1>

                <p className={`text-sm leading-8 sm:text-base ${theme.body}`}>
                  {content.hero.lead}
                </p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <a
                    href="#iletisim"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium tracking-wide transition-colors ${theme.primaryBtn}`}
                  >
                    <Calendar className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span>{content.hero.primaryCta}</span>
                  </a>
                  <a
                    href={CONTACT_DATA.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium transition-colors ${theme.secondaryBtn}`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <TurkeyFlag className="h-3 w-4.5" />
                    <span dir="ltr">{CONTACT_DATA.trPhoneDisplay}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                  </a>
                </div>
              </div>

              {/* Real Kazım Bey Office Photograph */}
              <div className="lg:col-span-5">
                <div className={`mx-auto max-w-xs sm:max-w-sm lg:max-w-none border ${theme.surface}`}>
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src="/images/kazim-dehghan.jpg"
                      alt={`${content.brand.name} — I.C.I International Investment Consultant Lawyer`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className={`flex items-center justify-between gap-3 border-t px-4 py-3 text-xs ${theme.border}`}>
                    <div className="min-w-0">
                      <p className={`font-medium truncate ${theme.heading}`}>
                        {content.brand.name}
                      </p>
                      <p className={`mt-0.5 truncate ${theme.muted}`}>
                        {content.hero.portraitCaptionRole}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <TurkeyFlag className="h-3.5 w-5" />
                      <IranFlag className="h-3.5 w-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean 3-Column Credentials Bar with Refined Icons & Flags */}
            <div
              className={`mt-14 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-3 ${theme.border}`}
            >
              <div className="flex items-start gap-3">
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border ${theme.iconBox}`}>
                  <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div className="space-y-0.5">
                  <p className={`text-[11px] uppercase tracking-wider ${theme.muted}`}>
                    {content.hero.credentials[0].label}
                  </p>
                  <p className={`text-sm font-medium ${theme.heading}`}>
                    {content.hero.credentials[0].value}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border ${theme.iconBox}`}>
                  <Award className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div className="space-y-0.5">
                  <p className={`text-[11px] uppercase tracking-wider ${theme.muted}`}>
                    {content.hero.credentials[1].label}
                  </p>
                  <p className={`text-sm font-medium ${theme.heading}`}>
                    {content.hero.credentials[1].value}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border ${theme.iconBox}`}>
                  <Languages className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div className="space-y-1">
                  <p className={`text-[11px] uppercase tracking-wider ${theme.muted}`}>
                    {content.hero.credentials[2].label}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium">
                      <TurkeyFlag className="h-3 w-4.5" />
                      <span>TR</span>
                    </span>
                    <span className={theme.muted}>•</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium">
                      <IranFlag className="h-3 w-4.5" />
                      <span className="font-persian">فارسی</span>
                    </span>
                    <span className={theme.muted}>•</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium">
                      <UkFlag className="h-3 w-4.5" />
                      <span>EN</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. EDUCATION, ACADEMIC BACKGROUND & OFFICIAL I.C.I EMBLEM */}
        <section
          id="egitim"
          className={`border-b py-16 sm:py-22 ${theme.bandBg} ${theme.border}`}
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
              <div className="space-y-3 md:col-span-8">
                <div className="flex items-center gap-2">
                  <GraduationCap className={`h-4 w-4 ${theme.muted}`} strokeWidth={1.5} />
                  <p className={`text-xs uppercase tracking-wider ${theme.muted}`}>
                    {content.educationSection.eyebrow}
                  </p>
                </div>
                <h2
                  className={`text-2xl sm:text-4xl ${headingFont} ${theme.heading}`}
                >
                  {content.educationSection.heading}
                </h2>
                <p className={`text-sm leading-8 ${theme.body}`}>
                  {content.educationSection.intro}
                </p>
              </div>

              {/* Official I.C.I Brand Sign Showcase */}
              <div className="md:col-span-4">
                <div className={`mx-auto max-w-[220px] md:ms-auto md:me-0 border ${theme.surface}`}>
                  <div className="relative aspect-square w-full overflow-hidden">
                    <Image
                      src="/images/ici-logo.jpg"
                      alt="I.C.I — International Investment Consultant Lawyer"
                      fill
                      sizes="220px"
                      className="object-cover"
                    />
                  </div>
                  <div className={`border-t px-3 py-2 text-center text-[10px] tracking-wider uppercase ${theme.border} ${theme.muted}`}>
                    I.C.I • Mizan Legal
                  </div>
                </div>
              </div>
            </div>

            <div className={`divide-y border-y ${theme.border}`}>
              {content.educationSection.records.map((rec, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="flex items-center gap-2.5 sm:col-span-3 sm:items-start">
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center border ${theme.iconBox}`}>
                      <EducationIcon idx={idx} className="h-3.5 w-3.5" />
                    </span>
                    <span className={`text-xs font-medium ${theme.muted}`}>
                      {rec.period}
                    </span>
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

            {/* Selected Academic Research Papers */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <FileText className={`h-3.5 w-3.5 ${theme.muted}`} strokeWidth={1.5} />
                <p className={`text-xs uppercase tracking-wider ${theme.muted}`}>
                  {content.educationSection.researchLabel}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {content.educationSection.researchTopics.map((topic, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 border p-4 text-sm leading-7 ${theme.surface} ${theme.body}`}
                  >
                    <BookOpen className={`mt-1.5 h-3.5 w-3.5 shrink-0 ${theme.muted}`} strokeWidth={1.5} />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. HANDLED CASES & CORE PRACTICE MATTERS */}
        <section id="davalar" className={`border-b py-16 sm:py-22 ${theme.border}`}>
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Scale className={`h-4 w-4 ${theme.muted}`} strokeWidth={1.5} />
                  <p className={`text-xs uppercase tracking-wider ${theme.muted}`}>
                    {content.casesSection.eyebrow}
                  </p>
                </div>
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

            <div className={`divide-y border-y ${theme.border}`}>
              {content.casesSection.items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-6"
                >
                  <div className="space-y-2.5 lg:col-span-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center border ${theme.iconBox}`}>
                        <CaseIcon id={item.id} />
                      </span>
                      <span className={`font-mono text-xs ${theme.muted}`}>
                        {item.number}
                      </span>
                      <CaseFlags id={item.id} />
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
                        <li key={i} className="flex items-start gap-2">
                          <Check className={`mt-1 h-3.5 w-3.5 shrink-0 ${theme.muted}`} strokeWidth={1.8} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleRequestConsultation(item.title)}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4 transition-opacity hover:opacity-70 ${theme.heading}`}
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

        {/* 4. SELECTED LEGAL ARTICLES */}
        <section
          id="yazilar"
          className={`border-b py-16 sm:py-22 ${theme.bandBg} ${theme.border}`}
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <BookOpen className={`h-4 w-4 ${theme.muted}`} strokeWidth={1.5} />
                  <p className={`text-xs uppercase tracking-wider ${theme.muted}`}>
                    {content.articlesSection.eyebrow}
                  </p>
                </div>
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

            <div className={`divide-y border-y ${theme.border}`}>
              {content.articlesSection.items.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setActiveArticle(article)}
                  className={`cursor-pointer grid grid-cols-1 gap-3 py-6 px-2 transition-colors lg:grid-cols-12 lg:items-center ${theme.hoverRow}`}
                >
                  <div className={`text-xs lg:col-span-3 space-y-1 ${theme.muted}`}>
                    <p className={`font-medium ${theme.heading}`}>
                      {article.category}
                    </p>
                    <p className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      <span>{article.readTime}</span>
                    </p>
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

        {/* 5. CONTACT & DIRECT CONSULTATION WITH COUNTRY FLAGS & ICONS */}
        <section id="iletisim" className="py-16 sm:py-22">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Phone className={`h-4 w-4 ${theme.muted}`} strokeWidth={1.5} />
                    <p className={`text-xs uppercase tracking-wider ${theme.muted}`}>
                      {content.contactSection.eyebrow}
                    </p>
                  </div>
                  <h2
                    className={`text-2xl sm:text-4xl ${headingFont} ${theme.heading}`}
                  >
                    {content.contactSection.heading}
                  </h2>
                  <p className={`text-sm leading-7 ${theme.body}`}>
                    {content.contactSection.lead}
                  </p>
                </div>

                <div className={`divide-y border-y text-sm ${theme.border}`}>
                  {/* Turkey Line + WhatsApp */}
                  <div className="py-4 space-y-2">
                    <p className={`inline-flex items-center gap-2 text-xs ${theme.muted}`}>
                      <TurkeyFlag className="h-3.5 w-5" />
                      <span>{content.contactSection.trLineLabel}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={CONTACT_DATA.trPhoneHref}
                        dir="ltr"
                        className={`inline-flex items-center gap-1.5 font-medium hover:underline ${theme.heading}`}
                      >
                        <Phone className="h-3.5 w-3.5 opacity-70" />
                        <span>{CONTACT_DATA.trPhoneDisplay}</span>
                      </a>
                      <a
                        href={CONTACT_DATA.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs underline underline-offset-4 ${theme.body}`}
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{content.contactSection.whatsappLabel}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  {/* Iran Lines */}
                  <div className="py-4 space-y-2">
                    <p className={`inline-flex items-center gap-2 text-xs ${theme.muted}`}>
                      <IranFlag className="h-3.5 w-5" />
                      <span>{content.contactSection.irLinesLabel}</span>
                    </p>
                    <div className="flex flex-col gap-1.5" dir="ltr">
                      <a
                        href={CONTACT_DATA.irPhone1Href}
                        className={`inline-flex w-fit items-center gap-1.5 font-medium hover:underline ${theme.heading}`}
                      >
                        <Phone className="h-3.5 w-3.5 opacity-70" />
                        <span>{CONTACT_DATA.irPhone1Display}</span>
                      </a>
                      <a
                        href={CONTACT_DATA.irPhone2Href}
                        className={`inline-flex w-fit items-center gap-1.5 font-medium hover:underline ${theme.heading}`}
                      >
                        <Phone className="h-3.5 w-3.5 opacity-70" />
                        <span>{CONTACT_DATA.irPhone2Display}</span>
                      </a>
                    </div>
                  </div>

                  {/* Emails */}
                  <div className="py-4 space-y-2">
                    <p className={`inline-flex items-center gap-2 text-xs ${theme.muted}`}>
                      <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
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

                  {/* Availability */}
                  <div className="py-4 space-y-1.5">
                    <p className={`inline-flex items-center gap-2 text-xs ${theme.muted}`}>
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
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

      {/* QUIET FOOTER */}
      <footer className={`border-t py-10 pb-20 ${theme.border} ${theme.bandBg}`}>
        <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-4 text-xs leading-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <IciLogoMark size="sm" isDark={isDark} />
              <div>
                <p className={`font-medium ${theme.heading}`}>
                  {content.footer.copyright}
                </p>
                <p className={`text-[11px] ${theme.muted}`}>
                  I.C.I — International Investment Consultant Lawyer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <TurkeyFlag className="h-3.5 w-5" />
              <IranFlag className="h-3.5 w-5" />
              <UkFlag className="h-3.5 w-5" />
            </div>
          </div>
          <p className={theme.muted}>{content.footer.disclaimer}</p>
        </div>
      </footer>

      {/* Whisper-quiet bottom corner monochrome tone switcher */}
      <div className="fixed bottom-4 end-4 z-40">
        <div
          className={`inline-flex items-center border shadow-sm backdrop-blur-sm ${
            isDark
              ? "border-zinc-800 bg-[#111113]/95"
              : "border-zinc-300 bg-white/95"
          }`}
          role="group"
          aria-label={content.toneSwitcherLabel}
        >
          {TONE_KEYS.map((t) => {
            const active = tone === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => handleToneChange(t)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                  active
                    ? isDark
                      ? "bg-white text-zinc-950"
                      : "bg-zinc-950 text-white"
                    : `${theme.muted} hover:${theme.heading}`
                }`}
              >
                <ToneIcon tone={t} />
                <span>{content.tones[t]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Reader Modal */}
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
